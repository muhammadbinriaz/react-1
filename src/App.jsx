import React, { useState } from "react";
import CounterDisplay from "./components/CounterDisplay";

const App = () => {
  const [count, setcount] = useState(0);

  let inc = () => {
    setcount(count + 1);
  };

  let dec = () => {
    setcount(count - 1);
  };

  let reset = () => {
    setcount(count * 0);
  };
  return (
    <>
      <CounterDisplay count={count} />
      <button onClick={inc}>inrease</button>
      <button onClick={dec}>Decrease</button>
      <button onClick={reset}>Reset</button>
    </>
  );
};

export default App;
