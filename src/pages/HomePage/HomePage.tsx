import { Link } from "react-router";
import styles from "./HomePage.module.css";

export default function HomePage() {
  return (
    <>
      <h1 className={styles.text}>Home Page</h1>
      <Link to="/login">Login</Link>
    </>
  );
}
