import styles from "./Container.module.css";
import React from "react";
import "../App.css";

const Container = ({ children }) => {
  return <div className={styles["container"]}>{children}</div>;
};

export default Container;
