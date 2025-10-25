import { useState } from "react";

export default function ToDoListComponent({ heading }) {
    // I define states to store current task list data (in an array), update current task list data, store newTask and update new task
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const handleAddTask = () => {
    // adds new task to new task state if the input is not empty and add button is clicked (line28)
    if (!newTask.trim()) return;
    setTasks([...tasks, newTask]);
    setNewTask("");
  };

  const handleDeleteTask = (index) => {
    // deletes a task if the delete button next to a task is clicked (line 38). The filter function will return all the other indexes of that array except the deleted index
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>{heading}</h2>
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        style={{ padding: "5px", width: "200px", marginRight: "10px" }}
      />
      <button onClick={handleAddTask} style={{ padding: "5px 10px" }}>Add</button>


    {/* If no task, No tasks yet message is displayed*/}
      {tasks.length === 0 ? (
        <p style={{ color: "gray", marginTop: "10px" }}>No tasks yet!</p>
      ) : (
        <ul style={{ marginTop: "10px", listStyle: "none", padding: 0 }}>
          {tasks.map((task, index) => (
            <li key={index} style={{ marginBottom: "5px" }}>
              {task}
              <button onClick={() => handleDeleteTask(index)} style={{ marginLeft: "10px", padding: "2px 5px" }}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

