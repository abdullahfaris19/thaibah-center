import { Link, useSearchParams } from "react-router";

const categories = {
  chocolate: "Chocolate Items",
  candy: "Candy & Confections",
  islamic: "Islamic Gifts",
};

function Products() {
  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");

  const title = Object.hasOwn(categories, category)
    ? categories[category]
    : "Chocolates, Candy & Islamic Gifts";

  return (
    <section className="page-section">

      <div className="container">

        <span className="page-label">
          Thaibah Center Boutique
        </span>

        <h1>{title}</h1>

        <p>
          Explore our collection of handcrafted chocolates,
          delicious confections and meaningful Islamic gifts.
        </p>

        <div className="category-links">

          <Link to="/products">
            All Items
          </Link>

          <Link to="/products?category=chocolate">
            Chocolate Items
          </Link>

          <Link to="/products?category=candy">
            Candy & Confections
          </Link>

          <Link to="/products?category=islamic">
            Islamic Items
          </Link>

        </div>

      </div>

    </section>
  );
}

export default Products;