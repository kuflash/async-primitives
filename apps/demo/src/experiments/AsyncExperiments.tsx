import React from 'react';
import AsyncDemo from '../components/AsyncDemo';

const AsyncExperiments: React.FC = () => {
  return (
    <div className="async-experiments">
      <h1>Async Primitives Experiments</h1>
      <p>Эксперименты с асинхронными примитивами в React</p>
      
      <div className="experiments-grid">
        <AsyncDemo title="Basic Async Hook" />
        <AsyncDemo title="Retry Logic Demo" />
        <AsyncDemo title="Error Handling" />
      </div>
    </div>
  );
};

export default AsyncExperiments;