
import React, { useState } from "react";
import './../styles/App.css';
import Tooltip from "./Tooltip";

const App = () => {
  return (
    <div>
      <Tooltip text="This is a tooltip">
        <h1 style={{ borderBottom: "1px solid black"}}>Hower over me</h1>
      </Tooltip>
      <Tooltip text="This is another tooltip">
        <h3 style={{ borderBottom: "1px solid gray" }}>Hower over me to see another tooltip</h3>
      </Tooltip>
    </div>
  )
}

export default App
