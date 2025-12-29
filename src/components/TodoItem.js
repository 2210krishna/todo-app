import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";

const TodoItem = ({ todo, deleteTodo, editTodo, toggleComplete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleEdit = () => {
    if (isEditing && newText.trim() !== "") {
      editTodo(todo.id, newText);
    }
    setIsEditing(!isEditing);
  };

  return (
    <div
      className={`d-flex justify-content-between align-items-center border rounded p-3 mb-2 ${
        todo.completed ? "bg-success-subtle text-decoration-line-through" : ""
      }`}
    >
      {isEditing ? (
        <Form.Control
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          className="me-2"
        />
      ) : (
        <span
          onClick={() => toggleComplete(todo.id)}
          style={{ cursor: "pointer" }}
        >
          {todo.text}
        </span>
      )}

      <div className="d-flex gap-2">
        <Button
          variant={isEditing ? "warning" : "primary"}
          size="sm"
          onClick={handleEdit}
        >
          {isEditing ? "Save" : "Edit"}
        </Button>
        <Button variant="danger" size="sm" onClick={() => deleteTodo(todo.id)}>
          Delete
        </Button>
      </div>
    </div>
  );
};

export default TodoItem;
