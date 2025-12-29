import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";

const TodoInput = ({ addTodo }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
    addTodo(text);
    setText("");
  };

  return (
    <Form onSubmit={handleSubmit} className="d-flex gap-2">
      <Form.Control
        type="text"
        placeholder="Add a new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Button type="submit" variant="success">
        Add
      </Button>
    </Form>
  );
};

export default TodoInput;
