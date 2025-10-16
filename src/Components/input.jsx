import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import List from "./list";

const STORAGE_KEY = "todo_items";

const Input = () => {
  const [inputvalue, setInputvalue] = useState("");
  // lazy initialize from localStorage to avoid overwrite on mount
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error("Failed to parse localStorage items", e);
      return [];
    }
  });
  const [EditIndex, setEditIndex] = useState(null); // null => not editing

  // only save when items change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error("Failed to save items to localStorage", e);
    }
  }, [items]);

  const handleInput = (e) => {
    setInputvalue(e.target.value);
  };

  const handleDelete = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
    if (EditIndex !== null && index === EditIndex) {
      setEditIndex(null);
      setInputvalue("");
    } else if (EditIndex !== null && index < EditIndex) {
      setEditIndex((prev) => prev - 1);
    }
  };

  const startEdit = (index) => {
    setInputvalue(items[index]);
    setEditIndex(index);
  };

  const confirmEdit = (index) => {
    if (inputvalue.trim() === "") return;
    const newItems = [...items];
    newItems[index] = inputvalue;
    setItems(newItems);
    setInputvalue("");
    setEditIndex(null);
  };

  const handleAddOrUpdate = () => {
    const trimmed = inputvalue.trim();
    if (trimmed === "") return;

    if (EditIndex === null) {
      setItems((prev) => [...prev, trimmed]);
      setInputvalue("");
    } else {
      confirmEdit(EditIndex);
    }
  };

  return (
    <div>
      <Box
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: "45ch" } }}
        onSubmit={(e) => e.preventDefault()}
        noValidate
        autoComplete="off"
      >
        <TextField
          id="outlined-basic"
          label="Todo"
          variant="outlined"
          onChange={handleInput}
          value={inputvalue}
        />
      </Box>

      <Button
        variant="contained"
        color="primary"
        onClick={handleAddOrUpdate}
        type="button"
      >
        {EditIndex === null ? "ADD" : "UPDATE"}
      </Button>

      {/* render List normally; items are persisted to localStorage via useEffect */}
      <List items={items} handleDelete={handleDelete} startEdit={startEdit} />
    </div>
  );
};

export default Input;
