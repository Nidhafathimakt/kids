import React from "react";

function Product({ product, addToCart, addToWishlist, liked }) {
  return (
    <div className="container mt-4">
      <div className="row">
        {product.map((products) => (
          <div className="col-md-3 col-sm-6 mb-3" key={products.id}>
            <div className="card h-100 shadow-sm ">
              <button
                className="heartIcon btn border-0 "
                onClick={() => addToWishlist(products.id)}
              >
                <i
                  className={`${
                    liked.includes(products.id) ? "fa-solid" : "fa-regular"
                  } fa-heart fa-xl`}
                  style={{
                    color: liked.includes(products.id) ? "red" : "black",
                  }}
                ></i>
              </button>

              <img
                src={products.image}
                alt={products.title}
                className="card-img-top p-4 w-100 "
                style={{ height: "200px", objectFit: "contain" }}
              />

              <div className="card-body">
                <h5 className="card-title fw-bold">
                  {" "}
                  {products.title.slice(0, 20)}
                </h5>
                <p>{products.description.slice(0, 50)}</p>
                <h5 className="card-price fw-bold">Rs {products.price} /-</h5>
                <div className="container  mt-3">
                  <button
                    className="btn btn-danger justify-content-center align-items-center mt-2 w-100 d-flex gap-2"
                    onClick={() => addToCart(products.id)}
                  >
                    <i className="bi bi-bag"></i> Add To Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
