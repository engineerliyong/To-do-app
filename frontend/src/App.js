import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";
function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);
  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/todos");
      if (!response.ok) {
        throw new Error("Failed to fetch todos");
      }
      const data = await response.json();
      setTodos(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching todos:", err);
    } finally {
      setLoading(false);
    }
  };
  const handleAddTodo = (newTodo) => {
    setTodos([newTodo, ...todos]);
  };
  const handleToggleTodo = (updatedTodo) => {
    setTodos(
      todos.map((todo) => (todo._id === updatedTodo._id ? updatedTodo : todo))
    );
  };
  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo._id !== id));
  };
  if (loading) {
    return (
      <div className="App">
        <h2>Loading todos...</h2>
      </div>
    );
  }
  if (error) {
    return (
      <div className="App">
        <h2>Error: {error}</h2>
        <button onClick={fetchTodos}>Retry</button>
      </div>
    );
  }
  return (
    <div className="App">
      <h1>Full-Stack Todo App</h1>
      <TodoForm onAddTodo={handleAddTodo} />
      <TodoList
        todos={todos}
        onToggle={handleToggleTodo}
        onDelete={handleDeleteTodo}
      />
    </div>
  );
}
export default App;
