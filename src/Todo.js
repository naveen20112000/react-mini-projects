import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  function addTask() {
    if (task.trim() === "") {
      alert("Enter a task");
      return;
    }

    setList([...list, task]);
    setTask("");
  }

  function deleteTask(index) {
    let newList = list.filter((item, i) => i !== index);
    setList(newList);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Todo App 📝</h1>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTask} style={{ marginLeft: "10px",backgroundColor:"red" }}>
        Add
      </button>

      <ul>
        {list.map((item, index) => (
          <li key={index}>
            {index + 1}. {item}
            <button
              onClick={() => deleteTask(index)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;