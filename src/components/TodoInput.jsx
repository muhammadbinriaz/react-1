import React, { useState } from "react";

const TodoInput = ({ add }) => {
  const [text, settext] = useState("");

  function store() {
    if (!text.trim()) return;
    add(text);
    settext("");
  }

  const handleEnter = (elem) => {
    if (elem.key === "Enter") {
      if (!text.trim()) return;
      add(text);
      settext("");
    }
  };

  return (
    <>
      <input
        value={text}
        onKeyDown={handleEnter}
        type="text"
        placeholder="enter todo"
        onChange={(elem) => {
          settext(elem.target.value);
        }}
      />

      <button onClick={store}>add todo</button>
    </>
  );
};

export default TodoInput;
