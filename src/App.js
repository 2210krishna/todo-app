import React, { useEffect, useState } from "react";
import { Container, Spinner } from "react-bootstrap";
import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import TodoItem from "./components/TodoItem";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  onSnapshot,
} from "firebase/firestore";
import { db } from "./firebase";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem("darkMode");
    return savedMode ? JSON.parse(savedMode) : false;
  });

  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  const todosRef = collection(db, "todos");

  // ✅ Listen to Firestore in realtime
  useEffect(() => {
    const unsubscribe = onSnapshot(todosRef, (snapshot) => {
      const todoData = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setTodos(todoData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // ✅ Save dark mode to localStorage
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  // ✅ Add Todo
  const addTodo = async (text) => {
    if (text.trim() === "") return;
    await addDoc(todosRef, { text, completed: false });
  };

  // ✅ Delete Todo
  const deleteTodo = async (id) => {
    await deleteDoc(doc(db, "todos", id));
  };

  // ✅ Toggle Complete
  const toggleComplete = async (id) => {
    const todo = todos.find((t) => t.id === id);
    await updateDoc(doc(db, "todos", id), { completed: !todo.completed });
  };

  // ✅ Edit Todo
  const editTodo = async (id, newText) => {
    if (newText.trim() === "") return;
    await updateDoc(doc(db, "todos", id), { text: newText });
  };

  return (
    <div
      className={`min-vh-100 ${
        darkMode ? "bg-dark text-light" : "bg-light text-dark"
      }`}
    >
      <Container className="py-5">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        <TodoInput addTodo={addTodo} />

        <div className="mt-4">
          {loading ? (
            <div className="text-center mt-5">
              <Spinner animation="border" variant={darkMode ? "light" : "dark"} />
              <p>Loading todos...</p>
            </div>
          ) : todos.length === 0 ? (
            <p className="text-center text-muted">No tasks yet.</p>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                deleteTodo={deleteTodo}
                editTodo={editTodo}
                toggleComplete={toggleComplete}
              />
            ))
          )}
        </div>
      </Container>
    </div>
  );
}

export default App;
