import React, { createContext, useContext, useEffect, useState, useTransition, useCallback, useRef } from 'react';
import {
  HistoryMode,
  RouteDefinition,
  RouterContextValue,
  RouterState,
  MatchedRoute,
} from './types';
import { resolveHistoryMode, getCurrentLocation, navigateTo, matchRoutes } from './history';

export const RouterContext = createContext<RouterContextValue | null>(null);
const OutletDepthContext = createContext<number>(0);

interface RouterProviderProps {
  routes: RouteDefinition[];
  defaultMode?: HistoryMode;
  loadingFallback?: React.ReactNode;
  errorFallback?: (error: Error, reset: () => void) => React.ReactNode;
  children?: React.ReactNode;
}

export const RouterProvider: React.FC<RouterProviderProps> = ({
  routes,
  defaultMode = 'auto',
  loadingFallback,
  errorFallback,
  children,
}) => {
  const mode = resolveHistoryMode(defaultMode);
  const [, startTransition] = useTransition();

  const [state, setState] = useState<RouterState>(() => {
    const loc = getCurrentLocation(mode);
    const searchParams = new URLSearchParams(loc.search);
    const matched = matchRoutes(routes, loc.path);

    return {
      currentPath: loc.path,
      searchParams,
      params: matched ? matched.params : {},
      loaderData: {},
      activeRoute: matched,
      isLoading: false,
      isError: false,
      error: null,
      mode,
    };
  });

  const loaderCache = useRef<Map<string, any>>(new Map());
  const abortControllerRef = useRef<AbortController | null>(null);

  // Executes loader for a matched route hierarchy
  const runLoaders = useCallback(
    async (matched: MatchedRoute | null, searchParams: URLSearchParams): Promise<Record<string, any>> => {
      if (!matched) return {};

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const ac = new AbortController();
      abortControllerRef.current = ac;

      const results: Record<string, any> = {};

      for (const r of matched.hierarchy) {
        if (typeof r.loader === 'function') {
          const cacheKey = `${r.path}_${matched.path}_${searchParams.toString()}`;
          if (loaderCache.current.has(cacheKey)) {
            results[r.path] = loaderCache.current.get(cacheKey);
          } else {
            try {
              const data = await r.loader({
                params: matched.params,
                searchParams,
                signal: ac.signal,
              });
              loaderCache.current.set(cacheKey, data);
              results[r.path] = data;
            } catch (err: any) {
              if (err.name === 'AbortError') return results;
              throw err;
            }
          }
        }
      }

      return results;
    },
    []
  );

  // Synchronize route changes
  const syncRoute = useCallback(
    async (targetPath?: string, targetSearch?: string) => {
      const loc = targetPath !== undefined 
        ? { path: targetPath, search: targetSearch || '' } 
        : getCurrentLocation(mode);

      const searchParams = new URLSearchParams(loc.search);
      const matched = matchRoutes(routes, loc.path);

      // Update document title if configured
      if (matched?.route.title) {
        if (typeof matched.route.title === 'function') {
          // resolved after loader
        } else {
          document.title = matched.route.title;
        }
      }

      setState((prev) => ({
        ...prev,
        currentPath: loc.path,
        searchParams,
        params: matched?.params || {},
        activeRoute: matched,
        isLoading: true,
        isError: false,
        error: null,
      }));

      try {
        const loadedData = await runLoaders(matched, searchParams);
        
        startTransition(() => {
          setState((prev) => {
            if (matched?.route.title && typeof matched.route.title === 'function') {
              try {
                document.title = matched.route.title(loadedData[matched.route.path]);
              } catch (_) {}
            }

            return {
              ...prev,
              loaderData: { ...prev.loaderData, ...loadedData },
              isLoading: false,
            };
          });
        });
      } catch (err: any) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          isError: true,
          error: err instanceof Error ? err : new Error(String(err)),
        }));
      }
    },
    [mode, routes, runLoaders]
  );

  // Initial load
  useEffect(() => {
    syncRoute();
  }, [syncRoute]);

  // Listen to browser navigation
  useEffect(() => {
    const handlePopState = () => {
      syncRoute();
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, [syncRoute]);

  const navigate = useCallback(
    (to: string, options?: { replace?: boolean }) => {
      navigateTo(to, mode, options);
      syncRoute();
    },
    [mode, syncRoute]
  );

  const revalidate = useCallback(async () => {
    loaderCache.current.clear();
    await syncRoute();
  }, [syncRoute]);

  const prefetch = useCallback(
    async (to: string) => {
      const [path, search] = to.split('?');
      const searchParams = new URLSearchParams(search || '');
      const matched = matchRoutes(routes, path);
      if (matched) {
        await runLoaders(matched, searchParams);
      }
    },
    [routes, runLoaders]
  );

  const contextValue: RouterContextValue = {
    ...state,
    navigate,
    revalidate,
    prefetch,
  };

  return (
    <RouterContext.Provider value={contextValue}>
      {state.isError && errorFallback ? (
        errorFallback(state.error || new Error('Route failed to render'), revalidate)
      ) : (
        <OutletDepthContext.Provider value={0}>
          {children || <Outlet />}
        </OutletDepthContext.Provider>
      )}
    </RouterContext.Provider>
  );
};

/**
 * Outlet renders the current matching level in the nested route hierarchy
 */
export const Outlet: React.FC = () => {
  const router = useContext(RouterContext);
  const depth = useContext(OutletDepthContext);

  if (!router) {
    throw new Error('Outlet must be used inside a <RouterProvider>');
  }

  const { activeRoute } = router;
  if (!activeRoute || depth >= activeRoute.hierarchy.length) {
    return null;
  }

  const currentRoute = activeRoute.hierarchy[depth];
  const Component = currentRoute.component;
  const element = currentRoute.element;

  const content = Component ? (
    React.isValidElement(Component) ? Component : <Component />
  ) : element || null;

  return (
    <OutletDepthContext.Provider value={depth + 1}>
      {content}
    </OutletDepthContext.Provider>
  );
};

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  replace?: boolean;
  activeClassName?: string;
  exact?: boolean;
  prefetch?: boolean;
}

/**
 * Modern Link component that supports adaptive history/hash modes and prefetching
 */
export const Link: React.FC<LinkProps> = ({
  to,
  replace = false,
  activeClassName = 'active',
  className = '',
  exact = false,
  prefetch = true,
  children,
  onClick,
  onMouseEnter,
  ...rest
}) => {
  const router = useContext(RouterContext);

  if (!router) {
    throw new Error('Link must be used inside a <RouterProvider>');
  }

  const { currentPath, mode, navigate, prefetch: prefetchRoute } = router;

  // Determine active status
  const targetClean = to.split('?')[0].replace(/\/+$/, '') || '/';
  const currentClean = currentPath.replace(/\/+$/, '') || '/';
  const isActive = exact
    ? currentClean === targetClean
    : currentClean === targetClean || (targetClean !== '/' && currentClean.startsWith(targetClean));

  const finalHref = mode === 'hash' ? `#${to}` : to;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      !e.defaultPrevented &&
      e.button === 0 && // left click
      !e.metaKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      !e.altKey &&
      !rest.target
    ) {
      e.preventDefault();
      navigate(to, { replace });
    }
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onMouseEnter) onMouseEnter(e);
    if (prefetch) {
      prefetchRoute(to);
    }
  };

  const combinedClassName = `${className} ${isActive ? activeClassName : ''}`.trim();

  return (
    <a
      href={finalHref}
      className={combinedClassName}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      aria-current={isActive ? 'page' : undefined}
      {...rest}
    >
      {children}
    </a>
  );
};
