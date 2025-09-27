import { renderHook, act } from '@testing-library/react-hooks';
import { useAsync } from './useAsync';
import { vi } from 'vitest';

const mockAsyncFunction = vi.fn();

describe('useAsync', () => {
  beforeEach(() => {
    mockAsyncFunction.mockClear();
  });

  it('should initialize with correct default state', () => {
    mockAsyncFunction.mockResolvedValue('test data');
    
    const { result } = renderHook(
      () => useAsync(mockAsyncFunction));

    expect(result.current.data).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(typeof result.current.execute).toBe('function');
    expect(typeof result.current.reset).toBe('function');
  });

  it('should execute async function and update state on success', async () => {
    const testData = 'test data';
    mockAsyncFunction.mockResolvedValue(testData);
    
    const { result } = renderHook(() => useAsync(mockAsyncFunction));

    await act(async () => {
      await result.current.execute();
    });

    expect(result.current.data).toBe(testData);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(mockAsyncFunction).toHaveBeenCalledTimes(1);
  });

  it('should handle errors correctly', async () => {
    const testError = new Error('Test error');
    mockAsyncFunction.mockRejectedValue(testError);
    
    const { result } = renderHook(() => useAsync(mockAsyncFunction));

    await act(async () => {
      await result.current.execute();
    });

    expect(result.current.data).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe(testError);
  });

  it('should reset state correctly', async () => {
    const testData = 'test data';
    mockAsyncFunction.mockResolvedValue(testData);
    
    const { result } = renderHook(() => useAsync(mockAsyncFunction));

    await act(async () => {
      await result.current.execute();
    });

    expect(result.current.data).toBe(testData);

    act(() => {
      result.current.reset();
    });

    expect(result.current.data).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('should execute immediately when immediate option is true', () => {
    mockAsyncFunction.mockResolvedValue('test data');
    
    renderHook(() => useAsync(mockAsyncFunction, { immediate: true }));

    expect(mockAsyncFunction).toHaveBeenCalledTimes(1);
  });
});