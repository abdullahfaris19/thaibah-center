import { Link } from "react-router";

function Register() {
  return (
    <section className="page-section">
      <div className="container">

        <h1>Create Account</h1>

        <p>Join Thaibah Center.</p>

        <Link className="page-button" to="/login">
          Already have an account?
        </Link>

      </div>
    </section>
  );
}

export default Register;