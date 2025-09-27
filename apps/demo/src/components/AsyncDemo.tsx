import React, { useState } from 'react';
import { useAsync, delay, retry } from '@async-primitives/basic';

interface AsyncDemoProps {
  title: string;
}

// Симуляция API вызова
const mockApiCall = async (shouldFail = false): Promise<string> => {
  await delay(1000 + Math.random() * 2000); // 1-3 секунды
  
  if (shouldFail) {
    throw new Error('API call failed');
  }
  
  return `Data loaded at ${new Date().toLocaleTimeString()}`;
};

const AsyncDemo: React.FC<AsyncDemoProps> = ({ title }) => {
  const [shouldFail, setShouldFail] = useState(false);
  const [useRetry, setUseRetry] = useState(false);

  const asyncFunction = async () => {
    if (useRetry) {
      return retry(() => mockApiCall(shouldFail), {
        maxAttempts: 3,
        delay: 500,
        backoff: 'exponential'
      });
    }
    return mockApiCall(shouldFail);
  };

  const { data, loading, error, execute, reset } = useAsync(asyncFunction);

  return (
    <div className="async-demo">
      <h3>{title}</h3>
      
      <div className="controls">
        <label>
          <input
            type="checkbox"
            checked={shouldFail}
            onChange={(e) => setShouldFail(e.target.checked)}
          />
          Simulate failure
        </label>
        
        <label>
          <input
            type="checkbox"
            checked={useRetry}
            onChange={(e) => setUseRetry(e.target.checked)}
          />
          Use retry logic
        </label>
      </div>

      <div className="actions">
        <button onClick={execute} disabled={loading}>
          {loading ? 'Loading...' : 'Execute'}
        </button>
        <button onClick={reset} disabled={loading}>
          Reset
        </button>
      </div>

      <div className="result">
        {loading && <div className="loading">⏳ Loading...</div>}
        {error && <div className="error">❌ Error: {error.message}</div>}
        {data && <div className="success">✅ Success: {data}</div>}
      </div>
    </div>
  );
};

export default AsyncDemo;