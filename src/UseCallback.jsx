import React from 'react'
const Child = React.memo(({ onIncrement }) => {
    console.log("Child rendered");
    return <button onClick={onIncrement}>Child Increment</button>;
});

// Ensure UseCallbackChild is wrapped with React.memo to prevent unnecessary re-renders
function UseCallback() {
    const [count, setCount] = React.useState(0);    

    // useCallback memoizes the function so it doesn't change on every render
    const increment = React.useCallback(() => {
        setCount(c => c + 1);
    }, []);

    return (
        <div>
            <h2>UseCallback</h2>
            <h2>Count: {count}</h2>
            <button onClick={increment}> Parent Increment </button>
            <Child onIncrement={increment} />
        </div>
    )
}

export default UseCallback