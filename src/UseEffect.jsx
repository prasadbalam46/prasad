import React from "react";

function UseEffect() {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    console.log("UseEffect called");
  }, []);
  return (
    <div>
      <h1>UseEffect</h1>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}> Click </button>
    </div>
  );
}

export default UseEffect;
