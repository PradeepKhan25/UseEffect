
import React from 'react';
import EffectExample from './EffectExample';
import './index.css';

function App() {
  return (
    <div className="practice">
      <h2>Interactive Example</h2>
      <p>This demonstrates the `useEffect` hook.</p>
      <div className="interactive-demo">
        <h3>useEffect Example</h3>
        <EffectExample />
      </div>
    </div>
  );
}

export default App;
