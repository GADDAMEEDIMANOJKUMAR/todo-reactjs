import { colors } from "@mui/material";
import React from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { grey, blue, red } from "@mui/material/colors";

const List = ({ items, handleDelete, startEdit}) => {
  if (!items) return null;

  return (
    <div style={{ marginTop: 20, marginBottom: 20, display: "flex", flexDirection: "column", gap: 10 }}>
        {items.map((item, index) => (

      <div
        key={index}
        style={{
          listStyle: "none",
          backgroundColor: grey[700],
          padding: 10,
          borderRadius: 5,
          width: 400,
          margin: "auto",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 15,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <input type="checkbox" />
          <span>{item}</span>
        </div>

        <div>
          <DeleteIcon
            style={{ cursor: "pointer", color: red[500], marginLeft: 10 }}
            onClick={() => handleDelete(index)}
          />
          <EditIcon
            style={{ cursor: "pointer", color: blue[500], marginLeft: 15 }}
            onClick={() => startEdit(index)}
          />
        </div>
      </div>
        ))}
    </div>
  );
};

export default List;
