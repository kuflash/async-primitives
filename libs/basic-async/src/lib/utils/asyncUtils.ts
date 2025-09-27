export const delay = (ms: number): Promise<void> => 
  new Promise(resolve => setTimeout(resolve, ms));

export interface CancelablePromise<T> extends Promise<T> {
  cancel: () => void;
}

export function makeCancelable<T>(promise: Promise<T>): CancelablePromise<T> {
  let isCanceled = false;

  const wrappedPromise = new Promise<T>((resolve, reject) => {
    promise
      .then(value => {
        if (!isCanceled) {
          resolve(value);
        }
      })
      .catch(error => {
        if (!isCanceled) {
          reject(error);
        }
      });
  }) as CancelablePromise<T>;

  wrappedPromise.cancel = () => {
    isCanceled = true;
  };

  return wrappedPromise;
}

export interface RetryOptions {
  maxAttempts: number;
  delay: number;
  backoff?: 'linear' | 'exponential';
}

export async function retry<T>(
  fn: () => Promise<T>,
  options: RetryOptions
): Promise<T> {
  let lastError: Error;
  
  for (let attempt = 1; attempt <= options.maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      
      if (attempt === options.maxAttempts) {
        throw lastError;
      }
      
      const delayMs = options.backoff === 'exponential' 
        ? options.delay * Math.pow(2, attempt - 1)
        : options.delay * attempt;
        
      await delay(delayMs);
    }
  }
  
  throw lastError!;
}

export function debounceAsync<T extends unknown[], R>(
  fn: (...args: T) => Promise<R>,
  ms: number
): (...args: T) => Promise<R> {
  let timeoutId: NodeJS.Timeout;
  let latestResolve: (value: R) => void;
  let latestReject: (reason: unknown) => void;

  return (...args: T): Promise<R> => {
    return new Promise<R>((resolve, reject) => {
      latestResolve = resolve;
      latestReject = reject;

      clearTimeout(timeoutId);
      timeoutId = setTimeout(async () => {
        try {
          const result = await fn(...args);
          latestResolve(result);
        } catch (error) {
          latestReject(error);
        }
      }, ms);
    });
  };
}