
import React, { useState } from "react";

export default function Tabs({ children }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="max-w-6xl mx-auto px-4 mt-8">
      <div className="flex gap-4 mb-4">
        {["Overview", "Course Details"].map((tab, i) => (
          <button
            key={i}
            className={`px-4 py-2 rounded ${activeTab === i ? "bg-purple-600 text-white" : "bg-gray-100"}`}
            onClick={() => setActiveTab(i)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div>{children[activeTab]}</div>
    </div>
  );
}
