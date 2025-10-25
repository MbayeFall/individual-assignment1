export default function NavMenu() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      padding: "20px",
      backgroundColor: "#f0f0f0",
      marginBottom: "30px",
      borderRadius: "8px"
    }}>
      {/* the next three lines display the navbar */}
      <a href="/" style={{ textDecoration: "none", color: "#333", fontWeight: "bold" }}>Home</a>
      <a href="/counter" style={{ textDecoration: "none", color: "#333", fontWeight: "bold" }}>Counter</a>
      <a href="/toDoList" style={{ textDecoration: "none", color: "#333", fontWeight: "bold" }}>Todo List</a>
    </nav>
  );
}




