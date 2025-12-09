import React, { useState } from "react";
import TodoInput from "./components/TodoInput";

const App = () => {
  const [todos, settodos] = useState([]);

  function addTodo(todo) {
    settodos([...todos, todo]);
  }

  return (
    <>
      <TodoInput add={addTodo} />
      <pre>{JSON.stringify(todos, null, 2)}</pre>
      <button></button>
    </>
  );
};

export default App;

