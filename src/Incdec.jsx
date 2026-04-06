import React from 'react'

function Incdec() {
    const [count, setCount] = React.useState(0);
    // const incHandler = () => {
    //     if(count < 10){
    //          setCount  (count + 1)
    //     }
       
    // }
    // const decHandler = () => {
    //     if(count > 0) {
    //     setCount  (count - 1)
    //     }
    // }
    
  return (
    <div>
        <h2> Incdec Component  </h2>
        <h1> {count} </h1>
       <div>
        {/* <button onClick={incHandler}> Increment </button>
        <button onClick={decHandler}> Decrement </button> */}
        <button onClick={() => count < 10 && setCount(count + 1)}> Increment </button>
        <button onClick={() => count > 0 && setCount(count - 1)}> Decrement </button>
       </div>
    </div>
  )
}

export default Incdec