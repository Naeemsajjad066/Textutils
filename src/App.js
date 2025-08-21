import React, { useState } from "react";
import "./App.css";
import About from "./components/About";
import Navbar from "./components/Navbar";
import TextForm from "./components/textForm";
import Alert from "./components/Alert";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route
// } from "react-router-dom";


function App() {
  const [mode, setMode] = useState("light");

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "rgb(1 73 86)"; // Dark color
      showAlert("success", "Dark mode is Enabled");
    } else {
      setMode("light");
      document.body.style.backgroundColor = "#c9eae2"; // Light color
      showAlert("success", "Dark Mode is Disabled");
    }
  };

  const [alert, setAlert] = useState(null);

  const showAlert = (type, message) => {
    setAlert({
      type: type,
      msg: message,
    });
    setTimeout(() => {
      setAlert(null);
    }, 1000);
  };

  return (
    <>
      <Navbar title="TextUtills" about="About Us" mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert} />
      
      <TextForm heading="Enter Text Here" mode={mode} />
      <About mode={mode} />
    </>
  );
}

export default App;