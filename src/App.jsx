import { useState, useEffect } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaRegEdit } from "react-icons/fa";

function App() {
  const [todoName, setTodoName] = useState("");
  const [todoList, setTodoList] = useState([]);
  const [editTodoIndex, setEditTodoIndex] = useState(null);

  useEffect(() => {
    let savedList = localStorage.getItem("Todolist");
    if (savedList) {
      setTodoList(JSON.parse(savedList));
    }
  }, []);


  function todoValue(value) {
    setTodoName(value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (todoName.trim() === "") return;

    let newTodoList = [...todoList];

    if (editTodoIndex === null) {
      newTodoList.push(todoName);
    } else {
      newTodoList[editTodoIndex] = todoName;
      setEditTodoIndex(null);
    }

    setTodoList(newTodoList);
    setTodoName("");
    localStorage.setItem("Todolist", JSON.stringify(newTodoList));
  }

  function deleteItem(i) {
   console.log(todoList)
   const deleteTodoItem = [...todoList] 
    deleteTodoItem.splice(i,1)
    setTodoList(deleteTodoItem)
    localStorage.setItem("Todolist",JSON.stringify(deleteTodoItem))
  }

  function editItem(i) {
   setEditTodoIndex(i)
   setTodoName(todoList[i])

  }

  function deleteAll() {
    setTodoList([]);
    localStorage.removeItem("Todolist");
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-r from-blue-800 via-purple-500 to-yellow-300 flex items-center justify-center p-6">

      <div className="bg-purple-900/70 backdrop-blur-md rounded-2xl text-white text-center py-10 px-6 w-full max-w-2xl shadow-2xl">

        <h1 className="text-4xl font-bold">Todo App</h1>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="mt-10 flex justify-center">
          
          <div className="flex w-full max-w-md bg-gradient-to-r from-blue-800 via-purple-500 to-yellow-300 p-[3px] rounded-lg">

            <input
              className="p-4 w-full rounded-l-lg font-bold text-lg text-black outline-none"
              type="text"
              placeholder="Enter your list item"
              value={todoName}
              onChange={(e) => todoValue(e.target.value)}
            />

            <button
              className="text-white px-6 py-4 bg-gradient-to-r from-blue-800 via-purple-500 to-yellow-300 rounded-r-lg font-bold text-lg hover:opacity-90 transition"
            >
              {editTodoIndex === null ? "Add" : "Edit"}
            </button>

          </div>
        </form>

        {/* Todo List */}
        <ul className="mt-6">
          {todoList.map((item, i) => (
            <li
              key={i}
              className="my-6 flex items-center justify-center gap-4 text-2xl"
            >
              <input
                type="text"
                value={item}
                readOnly
                className="text-white rounded-md p-4 font-bold text-lg w-1/2 bg-gradient-to-r from-blue-800 to-purple-600"
              />

              <RiDeleteBin6Line
                onClick={() => deleteItem(i)}
                className="text-3xl cursor-pointer hover:text-red-500 hover:scale-110 transition"
              />

              <FaRegEdit
                onClick={() => editItem(i)}
                className="text-3xl cursor-pointer hover:text-yellow-400 hover:scale-110 transition"
              />
            </li>
          ))}
        </ul>

        {/* Delete All Button */}
        <button
          onClick={deleteAll}
          className="mt-10 px-6 py-2 font-bold text-lg border-2 border-blue-800 rounded-lg hover:bg-blue-800 hover:text-white transition"
        >
          Delete All
        </button>

      </div>
    </div>
  );
}

export default App;