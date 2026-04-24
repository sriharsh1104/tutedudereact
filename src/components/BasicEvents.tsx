import React from "react";

function BasicEvents() {
  const handleClick = () => {
    alert("Button on Clicked");
  };
  const handleMouseEnter = () => {
    console.log("Mouse entered the button!");
  };
  const handleMouseLeave = () => {
    console.log("mouseleft button");
  };
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log("input value:", event?.target.value);
  };
  return (
    <div>
      <h2>Multiple Event Handling</h2>
      <button
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {" "}
        Hover Click Me
      </button>

      <br></br>
      <input
        type="text"
        onChange={handleInputChange}
        placeholder="Type something and watch the console"
      ></input>
    </div>
  );
}
export default BasicEvents;
