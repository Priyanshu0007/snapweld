import React from 'react';

export type HistoryMode = 'auto' | 'history' | 'hash';

export interface RouteLoaderContext {
  params: Record<string, string>;
  searchParams: URLSearchParams;
  signal?: AbortSignal;
}

export type RouteLoaderFn<T = any> = (context: RouteLoaderContext) => Promise<T> | T;

export interface RouteDefinition {
  path: string; // e.g. '/', '/about', '/dashboard', '/item/:id', '*'
  component?: React.ComponentType<any> | React.ReactNode;
  element?: React.ReactNode;
  loader?: RouteLoaderFn;
  layout?: React.ComponentType<{ children?: React.ReactNode }>;
  children?: RouteDefinition[];
  title?: string | ((data: any) => string);
  meta?: {
    description?: string;
    keywords?: string;
    [key: string]: any;
  };
}

export interface MatchedRoute {
  route: RouteDefinition;
  path: string;
  pattern: string;
  params: Record<string, string>;
  hierarchy: RouteDefinition[]; // nested layout stack
}

export interface RouterState {
  currentPath: string;
  searchParams: URLSearchParams;
  params: Record<string, string>;
  loaderData: Record<string, any>;
  activeRoute: MatchedRoute | null;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  mode: 'history' | 'hash';
}

export interface RouterContextValue extends RouterState {
  navigate: (to: string, options?: { replace?: boolean }) => void;
  revalidate: () => Promise<void>;
  prefetch: (to: string) => Promise<void>;
}
