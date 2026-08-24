import { useContext } from 'react';
import { RouterContext } from './router';
import { RouterContextValue } from './types';
import { compileRoutePattern } from './history';

export function useRouter(): RouterContextValue {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a <RouterProvider>');
  }
  return context;
}

export function useNavigate() {
  const { navigate } = useRouter();
  return navigate;
}

export function useLocation() {
  const { currentPath, searchParams, mode } = useRouter();
  return {
    pathname: currentPath,
    search: searchParams.toString() ? `?${searchParams.toString()}` : '',
    searchParams,
    mode,
  };
}

export function useParams<T extends Record<string, string> = Record<string, string>>(): T {
  const { params } = useRouter();
  return params as T;
}

export function useSearchParams(): [URLSearchParams, (newParams: Record<string, string> | URLSearchParams) => void] {
  const { searchParams, currentPath, navigate } = useRouter();

  const setSearchParams = (newParams: Record<string, string> | URLSearchParams) => {
    const params = new URLSearchParams(
      newParams instanceof URLSearchParams ? newParams.toString() : newParams
    );
    const queryString = params.toString();
    const target = queryString ? `${currentPath}?${queryString}` : currentPath;
    navigate(target);
  };

  return [searchParams, setSearchParams];
}

export function useLoaderData<T = any>(routePath?: string): T {
  const { loaderData, activeRoute } = useRouter();
  if (routePath) {
    return loaderData[routePath] as T;
  }
  if (activeRoute) {
    return loaderData[activeRoute.route.path] as T;
  }
  return undefined as unknown as T;
}

export function useRouterStatus() {
  const { isLoading, isError, error, mode, revalidate } = useRouter();
  return {
    isLoading,
    isError,
    error,
    mode,
    revalidate,
  };
}

export function useRouteMatch(pattern: string): boolean {
  const { currentPath } = useRouter();
  const { regex } = compileRoutePattern(pattern);
  return regex.test(currentPath);
}
