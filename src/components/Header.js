import React from "react";
import { Button } from "react-bootstrap";

const Header = ({ darkMode, setDarkMode }) => {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      <h1 className="fw-bold">📝 Smart ToDos</h1>
      <Button
        variant={darkMode ? "light" : "dark"}
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </Button>
    </div>
  );
};

export default Header;
