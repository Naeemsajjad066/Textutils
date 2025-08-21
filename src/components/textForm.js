import React, { useState, useRef } from "react";

export default function TextForm(props) {
  let myStyle = {
    backgroundColor: "black",
    color: "white",
    border: "none",
    fontSize: 15,
  };
  const [text, setText] = useState("");
  const textareaRef = useRef(null);

  const handleOnChange = (evt) => {
    setText(evt.target.value);
  };

  const handleUpCase = () => {
    let newText = text.toUpperCase();
    setText(newText);
  };

  const handleLoCase = () => {
    let newText = text.toLowerCase();
    setText(newText);
  };

  const handleClear = () => {
    let newText = "";
    setText(newText);
  };

  const handleExtSpaces = () => {
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "));
  };

  const handleSenCase = () => {
    let sentences = text.split(".");
    let newSentences = sentences.map((sentence) => {
      sentence = sentence.trim();
      if (sentence.length > 0) {
        return sentence.charAt(0).toUpperCase() + sentence.slice(1);
      } else {
        return sentence;
      }
    });
    let newText = newSentences.join(". ");
    setText(newText);
  };

  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  return (
    <div>
      <div className={`${props.mode === "light" ? "dark" : "light"} container mb-3 my-5`}>
        <h2 className={`text-${props.mode === "light" ? "dark" : "light"}`}>{props.heading}</h2>
        <textarea
          ref={textareaRef}
          className="form-control border border-black"
          value={text}
          id="mybox"
          rows="6"
          onChange={handleOnChange}
        ></textarea>
        <button
          className="btn btn-primary mx-2 my-3"
          style={myStyle}
          onClick={handleClear}
        >
          Clear Text
        </button>
        <button
          className="btn btn-primary mx-2 my-3"
          style={myStyle}
          onClick={handleUpCase}
        >
          Upper Case
        </button>
        <button
          className="btn btn-primary my-3 mx-2"
          style={myStyle}
          onClick={handleLoCase}
        >
          Lower Case
        </button>
        <button
          className="btn btn-primary my-3 mx-2"
          style={myStyle}
          onClick={handleSenCase}
        >
          Sentence Case
        </button>
        <button
          className="btn btn-primary my-3 mx-2"
          style={myStyle}
          onClick={handleExtSpaces}
        >
          Remove Extra Spaces
        </button>
      </div>
      <div className={`text-${props.mode === "light" ? "dark" : "light"} container mb-3 my-4`}>
        <h3>Summary</h3>
        <p>
          Words: {wordCount} and Characters: {text.length}
        </p>
      </div>
    </div>
  );
}
