import React from "react";

const WithoutCallbackChild = ({ onClick }) => {
  console.log("Child rendered");

  return <button onClick={onClick}>Child Button</button>;
};

export default WithoutCallbackChild;