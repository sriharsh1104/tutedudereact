import React from "react";

function CounterButton({ onButtonClick, color = "blue",text}) {
  return (<>
  
  
  
    <button
    
    onClick={onButtonClick}
      style=
      {{
        backgroundColor: color,
        color: "none",
        padding: "10px 15px",
        margin: "5px",
        borderRadius: "5px",
        cursor: "pointer",
        // fontweight: "bold",
      }}
    
    >
      
      {text}
    </button>
      </>
  );
}
export default CounterButton;
