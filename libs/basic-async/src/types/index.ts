// Core types for async-primitives library

/**
 * Represents the state of an async operation
 */
export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

/**
 * Options for async operations
 */
export interface AsyncOptions {
  immediate?: boolean;
  retries?: number;
  retryDelay?: number;
  timeout?: number;
}

/**
 * Result of an async operation
 */
export type AsyncResult<T> = {
  data: T;
  error: null;
} | {
  data: null;
  error: Error;
};

/**
 * Async function type
 */
export type AsyncFunction<T = unknown, P extends unknown[] = unknown[]> = (...args: P) => Promise<T>;

/**
 * Callback function for async state changes
 */
export type AsyncStateCallback<T> = (state: AsyncState<T>) => void;