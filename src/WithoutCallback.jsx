import React from 'react';
import './App.css';
import WithoutCallbackChild from './WithoutCallbackChild';


function WithoutCallback() {
  const [count, setCount] = React.useState(0);
   console.log("Parent rendered");

  const handleClick = () => {
    console.log("Button clicked");
  };

  return (
    <div>
       
      <h2>Parent Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    
      <WithoutCallbackChild onClick={handleClick} />
    </div>
  );
}

export default WithoutCallback;