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

// Lorem ipsum dolor sit amet consectetur, adipisicing elit. Modi, dolores rem officia labore, quam nobis repellat praesentium quisquam, nulla doloribus voluptatem aperiam. Optio expedita cumque officiis nihil, itaque vero repellat libero totam sunt ipsum sint recusandae, iste ea dolorum magni. Itaque accusantium minima praesentium repellat distinctio id corrupti mollitia, ratione deleniti sit excepturi neque, placeat esse illo, nihil delectus similique amet eius molestias numquam ducimus veniam. Fuga saepe cum corporis, voluptatibus dolor doloremque debitis deleniti molestias cumque velit nihil asperiores numquam excepturi iste id perspiciatis. Mollitia eligendi non minima numquam! Exercitationem necessitatibus eius sunt, vel culpa nam? Architecto suscipit ab saepe delectus consectetur perspiciatis vero mollitia quam atque odit minima quidem, distinctio soluta eius nesciunt laborum quibusdam officia laudantium natus exercitationem provident ut, dolores totam tempora! Voluptate facere neque amet ex repellat, blanditiis deserunt quam rerum quasi id. Voluptas illo ullam magnam, iste amet necessitatibus vero maxime laborum nobis rerum aliquam modi, labore harum? Quae consectetur eius fugit excepturi, quas aliquid deserunt totam quis nihil incidunt iure unde laudantium. Neque natus laboriosam ad aut odio sit quas distinctio temporibus esse nisi omnis maiores minima perferendis non repellendus nobis accusamus aliquam, quidem ratione. Iusto provident magnam sint velit aut quibusdam quisquam aspernatur aliquam recusandae nemo nam adipisci accusamus voluptas fugiat voluptatem quis, illum earum. Aspernatur, dolorem facilis fuga hic esse labore at repellendus laborum, enim vero incidunt necessitatibus ipsum nisi explicabo suscipit porro! Deleniti harum labore accusamus nihil reiciendis ducimus quia voluptates obcaecati quibusdam est, qui facere odit quo optio atque cupiditate rerum, similique doloremque ex! Veniam quidem, quisquam doloribus omnis assumenda eius et vitae ea vel nemo, dolorem cupiditate placeat tempora quam odio nobis numquam, quas est culpa? Adipisci odio ratione ex eum impedit. Beatae mollitia cupiditate accusamus deleniti, quis accusantium aliquid veritatis voluptas fuga possimus corrupti laboriosam, cumque tempora. Veniam error ducimus voluptates officia enim temporibus maiores maxime illum dolorum inventore, obcaecati nihil aliquam ullam numquam ut repellendus, atque aperiam labore beatae nulla laudantium. Aliquid inventore ipsa voluptatibus facere, rem officiis nobis quis saepe provident hic accusamus perferendis ipsum sit eaque voluptas ipsam, ea, amet neque. Cupiditate repudiandae perspiciatis eum. Architecto quis reiciendis sit blanditiis! Minus in a aut ipsum eum quibusdam quos asperiores ipsa esse, maiores ex quidem fugiat, id sequi adipisci hic? Non sapiente aut cum molestiae distinctio assumenda omnis adipisci perferendis asperiores aspernatur. Voluptatum ex ea, animi soluta architecto alias quo reprehenderit assumenda, minima omnis expedita.
// import React, { useState } from "react";

// const TodoInput = ({ onAdd }) => {
//   const [text, settext] = useState("");

//   function add() {
//     if (!text.trim()) return; // ignore empty input
//     onAdd(text); //send to app
//     settext("");
//   }
//   return (
//     <>
//       <input
//         value={text}
//         type="text"
//         placeholder="enter todo"
//         onChange={(elem) => {
//           settext(elem.target.value);
//         }}
//       />
//       <button onClick={add}>Add todo</button>
//     </>
//   );
// };

// export default TodoInput;
