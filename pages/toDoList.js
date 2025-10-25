import NavMenu from "../components/NavMenu";
import TodoList from "../components/ToDoList";

export default function TodoListPage() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "30px" }}>
      <NavMenu />
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}></h1>
      <TodoList />
    </div>
  );
}


