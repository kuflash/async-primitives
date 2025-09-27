import { describe, it, expect, vi } from 'vitest';
import { delay, retry } from './asyncUtils';

describe('asyncUtils', () => {
  describe('delay', () => {
    it('should delay execution for specified time', async () => {
      const start = Date.now();
      await delay(100);
      const end = Date.now();
      
      expect(end - start).toBeGreaterThanOrEqual(90); // Allow some tolerance
    });
  });

  describe('retry', () => {
    it('should succeed on first attempt', async () => {
      const mockFn = vi.fn().mockResolvedValue('success');
      
      const result = await retry(mockFn, {
        maxAttempts: 3,
        delay: 10
      });
      
      expect(result).toBe('success');
      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('should retry on failure and eventually succeed', async () => {
      const mockFn = vi.fn()
        .mockRejectedValueOnce(new Error('fail 1'))
        .mockRejectedValueOnce(new Error('fail 2'))
        .mockResolvedValue('success');
      
      const result = await retry(mockFn, {
        maxAttempts: 3,
        delay: 10
      });
      
      expect(result).toBe('success');
      expect(mockFn).toHaveBeenCalledTimes(3);
    });

    it('should throw error after max attempts', async () => {
      const mockFn = vi.fn().mockRejectedValue(new Error('always fails'));
      
      await expect(retry(mockFn, {
        maxAttempts: 2,
        delay: 10
      })).rejects.toThrow('always fails');
      
      expect(mockFn).toHaveBeenCalledTimes(2);
    });
  });
});