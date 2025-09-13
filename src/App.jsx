import React, { useState } from "react";
import Container from "./Components/Container";
import Display from "./Components/Display";
import ButtonsContainer from "./Components/ButtonsContainer";

const App = () => {
  const [display, setDisplay] = useState([]);

  const handleOnClick = (buttonName) => {
    if (buttonName === "C") {
      setDisplay("");
    } else if (buttonName === "=") {
      const result = eval(display);
      setDisplay(result);
    } else {
      console.log(buttonName);
      const newDisplay = display + buttonName;
      setDisplay(newDisplay);
    }
  };

  return (
    <Container>
      <div>
        <h1 className="calculator-heading">Calculator</h1>
        <Display display={display} />
        <ButtonsContainer handleButtonClick={handleOnClick} />
      </div>
    </Container>
  );
};

export default App;
