import styles from "./ButtonsContainer.module.css";
import React from "react";

const ButtonsContainer = ({ handleButtonClick }) => {
  const buttonNames = [
    "C",
    "1",
    "2",
    "3",
    "+",
    "4",
    "5",
    "6",
    "-",
    "7",
    "8",
    "9",
    "/",
    "*",
    ".",
    "0",
    "=",
  ];

  return (
    <div className={styles["buttons-container"]}>
      {buttonNames.map((buttonName) => {
        return (
          <button
            className={`btn ${styles["btn-names"]} ${styles["btn-info"]}`}
            onClick={() => handleButtonClick(buttonName)}
          >
            {buttonName}
          </button>
        );
      })}
    </div>
  );
};

export default ButtonsContainer;
