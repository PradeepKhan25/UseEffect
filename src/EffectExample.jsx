import React, { useState, useEffect } from 'react';

function EffectExample() {
    const [count, setCount] = useState(0);
    const [seconds, setSeconds] = useState(0);
    
    // Effect 1: Updates the document title whenever the 'count' state changes.
    // The dependency array [count] tells React to re-run this effect only
    // when 'count' is different from the last render.
    useEffect(() => {
        document.title = `Count: ${count} | React App`;
    }, [count]);
    
    // Effect 2: Sets up a timer that runs once on component mount.
    // An empty dependency array [] tells React to run this effect once on mount
    // and clean it up on unmount. The 'return' function handles the cleanup.
    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(sec => sec + 1);
        }, 1000);
        
        // This is the cleanup function. It runs when the component unmounts
        // or before the effect runs again (if dependencies change).
        return () => clearInterval(interval);
    }, []);
    
    return (
        <div>
            <h4>Document Title Effect</h4>
            <p>Current count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment Count</button>
            
            <h4>Timer Effect</h4>
            <p>Page open for: {seconds} seconds</p>
        </div>
    );
}

export default EffectExample;