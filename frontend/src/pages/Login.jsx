import { Link } from "react-router";

function Login() {
  return (
    <section className="page-section">
      <div className="container">

        <h1>Welcome Back</h1>

        <p>Sign in to your Thaibah Center account.</p>

        <Link className="page-button" to="/register">
          Create Account
        </Link>

      </div>
    </section>
  );
}

export default Login;