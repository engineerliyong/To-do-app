function TodoItem({ todo, onToggle, onDelete }) {
  const handleToggle = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/todos/${todo._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            completed: !todo.completed,
          }),
        }
      );
      if (response.ok) {
        const updatedTodo = await response.json();
        onToggle(updatedTodo);
      }
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };
  const handleDelete = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/todos/${todo._id}`,
        {
          method: "DELETE",
        }
      );
      if (response.ok) {
        onDelete(todo._id);
      }
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };
  return (
    <div
      style={{
        textDecoration: todo.completed ? "line-through" : "none",
        padding: "10px",
        margin: "10px 0",
        border: "1px solid #ddd",
        borderRadius: "5px",
      }}
    >
      <h3>{todo.title}</h3>
      <p>{todo.description}</p>
      <button onClick={handleToggle}>
        {todo.completed ? "Mark Incomplete" : "Mark Complete"}
      </button>
      <button onClick={handleDelete} style={{ marginLeft: "10px" }}>
        Delete
      </button>
    </div>
  );
}
export default TodoItem;
