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

//<pre>{JSON.stringify(todos, null, 2)}</pre>

// Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eligendi corporis laborum laboriosam. Repudiandae, obcaecati laudantium culpa reprehenderit voluptatum animi hic fugit sint aperiam perspiciatis, omnis velit fugiat officiis optio magnam aut mollitia voluptate ducimus dignissimos praesentium nesciunt doloremque temporibus repellat. Ipsam obcaecati, temporibus repellendus beatae reiciendis fugiat sunt laborum ipsa! Quis tempora blanditiis voluptate. Perspiciatis, iste delectus reprehenderit magnam aspernatur necessitatibus minus sint hic natus quibusdam quis, corrupti vero! Consequatur, ducimus quas rem nemo aperiam voluptatum enim autem laboriosam, accusamus soluta odit perferendis temporibus cumque ipsa ut quod rerum. Assumenda sit delectus totam non necessitatibus, corporis voluptatibus, illum dolores molestiae iste quo cupiditate eveniet ullam aspernatur obcaecati quos, ea maxime vitae nihil itaque tenetur quae? Magnam debitis quo odio aspernatur repellat recusandae aut laboriosam, dignissimos in incidunt ab ipsa facere adipisci sint harum. Ipsa aperiam, officiis officia rem optio consequuntur voluptatibus. Natus, magnam voluptatum. Officiis eaque repellat at possimus facilis aliquam dignissimos earum ut atque tenetur distinctio amet aperiam, temporibus quas sapiente veritatis consequatur adipisci laborum, consectetur quam molestias nesciunt ea? Deserunt debitis temporibus dolor dolorem, repellat eligendi sint nulla! Aspernatur iusto sunt unde nihil quidem et omnis cupiditate at natus iste amet, beatae ratione. Tenetur quaerat dolore, maxime voluptatibus voluptate, iusto, non porro nulla cumque itaque facilis distinctio magni amet sequi. Vitae itaque nulla necessitatibus. Delectus illum accusamus quas molestias odio similique, itaque placeat mollitia reiciendis reprehenderit doloribus, excepturi dolore ipsum libero alias nisi provident est natus maiores amet a, quisquam obcaecati voluptas nobis. Tenetur, commodi nulla? Dicta fugiat cumque ratione tenetur dolorem, quod, culpa vero quaerat libero repudiandae sequi provident! Dolores asperiores voluptates cum optio! Commodi, dolore explicabo ipsam qui sit quaerat eligendi quidem perspiciatis quisquam laudantium autem nostrum sapiente nam esse necessitatibus quas veritatis neque eius ab magnam itaque rerum rem suscipit illum? Sequi ipsam, consequuntur repudiandae quas fugit explicabo quis tempora, facilis similique itaque officia illo perferendis minima quam, modi sit laboriosam ducimus illum voluptas! Dicta nemo incidunt qui eos, accusamus est nihil magnam ut accusantium repellat assumenda iste ex, et expedita quas. Corrupti eos nam, sit itaque eveniet repellat! Aspernatur fuga ullam numquam consectetur libero deleniti, aliquam omnis at debitis reiciendis, facilis, explicabo velit soluta nesciunt repellendus odio modi quia? Error alias incidunt accusantium maxime sequi eum, molestiae ut assumenda ea tempore est quod ducimus nesciunt voluptatem mollitia, a molestias? Laborum, itaque. Eius sapiente laudantium corrupti facilis temporibus voluptatibus, laboriosam, minima sunt hic labore cumque!

// import React, { useState } from "react";
// import TodoInput from "./components/TodoInput";

// const App = () => {
//   const [todos, settodos] = useState([]);

//   function addTodo(newTodo) {
//     settodos([...todos, newTodo]);
//   }
//   return (
//     <div>
//       <TodoInput onAdd={addTodo} />

//       <h2>Todos:</h2>
//       <pre>{JSON.stringify(todos, null, 2)}</pre>
//     </div>
//   );
// };

// export default App;
