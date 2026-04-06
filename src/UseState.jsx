import React from 'react'

function UseState() {
    const [count, setCount] = React.useState(0);
    const incHandler = () => {
        setCount(count + 1);
    }   
  return (
    <div>
        <h1>UseState</h1>
        <h2>Count: {count}</h2>
        <button onClick={incHandler}> Click </button>
    </div>
  )
}
export default UseState