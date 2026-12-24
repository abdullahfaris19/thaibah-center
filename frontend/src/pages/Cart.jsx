import { Link } from "react-router";

function Cart() {
  return (
    <section className="page-section">
      <div className="container">

        <h1>Shopping Bag</h1>

        <p>Your shopping bag is empty.</p>

        <Link className="page-button" to="/products">
          Continue Shopping
        </Link>

      </div>
    </section>
  );
}

export default Cart;