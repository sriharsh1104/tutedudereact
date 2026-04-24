import React, { useState } from "react";
import CounterButton from "./CounterButton";

function Counter() {
  const [count, setCount] = useState(0);
  const handleIncrement = () => {   
    setCount(PrevCount => PrevCount + 1);
  };
  const handleDecrement = () => {
    setCount(PrevCount => PrevCount - 1);
  };
  const handleRest = () => {
    setCount(0);
  };
  const handleChangeBy = (amount)=> {
    setCount(prevCount => prevCount+amount);
  }
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Interactive Counter</h2>
      <div style={{ fontSize: "2rem", margin: "20px" }}>Count:{count}</div>
      <div>
        {/* <CounterButton onButtonClick={handleIncrement} text="Decrement" color="green"/> */}
        {/* <CounterButton onButtonClick={handleDecrement}color="red" text="increment"/> */}
        {/* <CounterButton onButtonClick={handleRest} color="grey" text="Reset" /> */}
        <CounterButton onButtonClick={()=>handleChangeBy(1)} color="lightgreen"  text="change"/>
      </div>
    </div>
  );
}
export default Counter;
