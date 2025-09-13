import styles from "./Display.module.css";
import React from "react";

const Display = ({ display }) => {
  return (
    <div className={`${styles["display"]} m-2`}>
      <input name="" id="display" value={display} readOnly></input>
    </div>
  );
};

export default Display;
