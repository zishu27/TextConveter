import React, { useState } from "react";

const TextFrom = (props) => {
  const [text, setText] = useState("");

  const handleUpClick = () => {
    console.log("Uppercase was clicked " + text);
    setText(text.toUpperCase());
  };

  const handleLowerClick = () => {
    console.log("Lowercase was clicked " + text);
    setText(text.toLowerCase());
  };

  const handleOnChange = (event) => {
    console.log("On change");
    setText(event.target.value);
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 w-full">
      <h1 className="text-center text-2xl md:text-3xl font-bold mb-4">
        {props.heading}
      </h1>

      <div className="w-full md:w-3/4 lg:w-1/2 mb-4">
        <textarea
          className="form-control text-center bg-secondary text-white placeholder-white rounded-lg p-3 w-full"
          placeholder="Enter Your Text"
          value={text}
          onChange={handleOnChange}
          id="myBox"
          rows="8"
        ></textarea>
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-3 w-full md:w-1/2">
        <button
          className="btn btn-success w-full sm:w-auto px-4 py-2"
          onClick={handleUpClick}
        >
          Convert to Uppercase
        </button>
        <button
          className="btn btn-danger w-full sm:w-auto px-4 py-2"
          onClick={handleLowerClick}
        >
          Convert to Lowercase
        </button>
      </div>
    </div>
  );
};

export default TextFrom;
