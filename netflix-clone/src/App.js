import React from "react";
import "./App.css";
import Home from "./Pages/Home/Home"; // This links your Home component

function App() {
  return (
    <div className="App">
      {/* This renders the Home component on your screen */}
      <Home />
    </div>
  );
}

export default App;
