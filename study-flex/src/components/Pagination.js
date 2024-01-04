import React from "react";

const Pagination = () => {
  return (
    <div>
      <div className="flex justify-center space-x-2 my-4">
        {" "}
        <button className="border border-black px-3 py-1 bg-mainColor">
          {" "}
          <img src="left.png" />{" "}
        </button>{" "}
        <button className="px-3 py-2">1</button>{" "}
        <button className="px-3 py-2">2</button>{" "}
        <button className="px-3 py-2">3</button>{" "}
        <button className="px-3 py-2">4</button>{" "}
        <button className="px-3 py-2">5</button>{" "}
        <button className="border border-black px-3 py-1 bg-mainColor">
          {" "}
          <img src="right.png" />{" "}
        </button>{" "}
      </div>
    </div>
  );
};

export default Pagination;
