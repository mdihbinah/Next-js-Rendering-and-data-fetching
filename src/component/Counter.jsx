'use client'
import React, { useState } from 'react';

const Counter = () => {
    const [count, setCount] = useState(0)
    console.log('Counter value', count);
    return (
        <div>
            <h3 className="text-4xl">Counter: {count}</h3>
            <button onClick={() => setCount(count + 1)} className='text-5xl'>Increment</button>
        </div>
    );
};

export default Counter;