import React, { useState } from "react";
import { FiCheckSquare, FiSquare } from "react-icons/fi";

function CustomCheckbox() {
  const [isChecked, setChecked] = useState(false);

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => setChecked(!isChecked)}
        className="focus:outline-none"
      >
        {isChecked ? (
          <FiCheckSquare size={24} color="#B4E42A" />
        ) : (
          <FiCheckSquare size={24} color="#9CA3AF" />
        )}
      </button>
      <label className="text-gray-600"></label>
    </div>
  );
}

export default CustomCheckbox;
