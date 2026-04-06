import React from 'react';

function UseMemo() {
    const [count, setCount] = React.useState(0);
    const [number, setNumber] = React.useState(10);
    const Factorial = React.useMemo(() => fact(number), [number])
   
    return (
        <div>
            <h2>Square : {Factorial}</h2>
            <h2>{count}</h2>

            <button onClick = {()=>setCount(count+1)}> Click </button>
        </div>
    );
}
const fact = (n) => {
    console.log("Calculating square...");
    return n * n;
}

export default UseMemo;