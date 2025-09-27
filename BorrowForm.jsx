import React from "react";
import api from "../services/api";

export default function BorrowForm({ bookId }) {
  const borrowBook = () => {
    api.post("/transactions/borrow", { bookId })
       .then(() => alert("Book borrowed successfully!"))
       .catch(() => alert("Error borrowing book"));
  };

  return (
    <button onClick={borrowBook} className="btn btn-primary">
      Borrow Book
    </button>
  );
}
