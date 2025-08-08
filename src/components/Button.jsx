import React from 'react'

// src/components/Button.jsx
export default function Button({ label = "Click Me", onClick }) {
  return (
    <button
      className="mt-2 px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
      onClick={onClick}
    >
      {label}
    </button>
  );
}

