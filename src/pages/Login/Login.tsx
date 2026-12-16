import { Link } from "react-router";

Link;
// import styles from "./Login.module.css";
export default function Login() {
  return (
    <>
      <h1>Login</h1>
      <p>Username</p>
      <p>password</p>

      <Link to="/">Back to Home</Link>
    </>
  );
}
