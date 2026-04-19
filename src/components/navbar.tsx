import { Link, NavLink } from "react-router-dom";
import styles from "./navbar.module.css";

function Navbar() {
  return (
    <div className={styles.navbar}>
      <Link to={"/"}>JOb Logo</Link>
      <div>
        <Link to={"/form"}>Form</Link>
        <Link to={"/task-manager"}>Task Manager</Link>
        <Link to={"/use-callback"}>Use Callback</Link>
      </div>
    </div>
  );
}

export default Navbar;
