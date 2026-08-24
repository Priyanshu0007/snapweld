import { HistoryMode, RouteDefinition, MatchedRoute } from './types';

/**
 * Determines whether hash routing should be used.
 * Hash routing is required for standalone file:/// protocol or single-file bundles.
 */
export function resolveHistoryMode(mode: HistoryMode): 'history' | 'hash' {
  if (mode === 'hash') return 'hash';
  if (mode === 'history') return 'history';

  // Auto-detect: if loaded via file: protocol or defined build mode, use hash
  if (typeof window !== 'undefined') {
    if (window.location.protocol === 'file:') return 'hash';
    // @ts-ignore
    if (typeof process !== 'undefined' && process.env?.BUILD_MODE === 'single-file') {
      return 'hash';
    }
  }
  return 'history';
}

/**
 * Extracts the current virtual path & search params based on current history mode
 */
export function getCurrentLocation(mode: 'history' | 'hash'): { path: string; search: string } {
  if (typeof window === 'undefined') {
    return { path: '/', search: '' };
  }

  if (mode === 'hash') {
    // Hash format: #/dashboard?tab=analytics
    const hash = window.location.hash.slice(1); // remove '#'
    if (!hash || hash === '') return { path: '/', search: '' };
    
    const [pathPart, searchPart] = hash.split('?');
    const normalizedPath = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
    return {
      path: normalizedPath || '/',
      search: searchPart ? `?${searchPart}` : '',
    };
  }

  return {
    path: window.location.pathname || '/',
    search: window.location.search || '',
  };
}

/**
 * Navigates to a target URL in the chosen history mode
 */
export function navigateTo(
  to: string,
  mode: 'history' | 'hash',
  options: { replace?: boolean } = {}
) {
  if (typeof window === 'undefined') return;

  const normalized = to.startsWith('/') ? to : `/${to}`;

  if (mode === 'hash') {
    const targetHash = `#${normalized}`;
    if (options.replace) {
      const url = new URL(window.location.href);
      url.hash = targetHash;
      window.location.replace(url.href);
    } else {
      window.location.hash = targetHash;
    }
  } else {
    if (options.replace) {
      window.history.replaceState({}, '', normalized);
    } else {
      window.history.pushState({}, '', normalized);
    }
    // Dispatch synthetic popstate event so listeners update immediately
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
}

/**
 * Parses URL pattern into regex & extracted param keys
 * e.g. "/items/:id/details" -> regex and ["id"]
 */
export function compileRoutePattern(pattern: string): { regex: RegExp; keys: string[] } {
  const keys: string[] = [];
  
  if (pattern === '*') {
    return { regex: /.*/, keys: [] };
  }

  // Normalize pattern
  const normalized = pattern.replace(/\/+$/, '') || '/';
  
  const regexStr = normalized
    .replace(/\/:([a-zA-Z0-9_]+)/g, (_, key) => {
      keys.push(key);
      return '/([^/]+)';
    })
    .replace(/\/\*/g, () => '/?(.*)');

  return {
    regex: new RegExp(`^${regexStr}$`),
    keys,
  };
}

/**
 * Flattens and matches a nested route tree against the given pathname
 */
export function matchRoutes(
  routes: RouteDefinition[],
  pathname: string,
  parentHierarchy: RouteDefinition[] = []
): MatchedRoute | null {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';

  for (const route of routes) {
    const currentHierarchy = [...parentHierarchy, route];
    const { regex, keys } = compileRoutePattern(route.path);
    const match = normalizedPath.match(regex);

    if (match) {
      const params: Record<string, string> = {};
      keys.forEach((key, index) => {
        params[key] = decodeURIComponent(match[index + 1]);
      });

      return {
        route,
        path: normalizedPath,
        pattern: route.path,
        params,
        hierarchy: currentHierarchy,
      };
    }

    // Check children if route is a layout or parent
    if (route.children && route.children.length > 0) {
      const childMatch = matchRoutes(route.children, pathname, currentHierarchy);
      if (childMatch) return childMatch;
    }
  }

  // Fallback wildcard if defined
  const wildcard = routes.find((r) => r.path === '*');
  if (wildcard) {
    return {
      route: wildcard,
      path: normalizedPath,
      pattern: '*',
      params: {},
      hierarchy: [...parentHierarchy, wildcard],
    };
  }

  return null;
}
