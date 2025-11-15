import React, { useEffect, useState } from "react";

function Cart({ setShowCart, cartItems, setCartItems }) {
  const [slideIn, setSlideIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlideIn(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setSlideIn(false);
    setTimeout(() => setShowCart(false), 400);
  };

  const removeCart = (id) => {
    const updated = cartItems.filter((item) => item.id != id);
    setCartItems(updated);
  };

  return (
    <div
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        zIndex: 999,
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "flex-end",
      }}
      onClick={handleClose}
    >
      <div
        className="cart-page"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "400px",
          height: "100%",
          borderLeft: "3px solid #939090",
          borderRadius: "10px 0 0 10px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
          backgroundColor: "white",
          transition: "transform 0.4s ease",
          transform: slideIn ? "translateX(0)" : "translateX(100%)",
        }}
      >
        <div className="container mt-3 d-flex justify-content-between">
          <h4>Cart</h4>
          <button onClick={handleClose} className="btn btn-sm">
            <i className="fa-solid fa-xmark fa-xl text-danger"></i>
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p className="container">No Cart items yet</p>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id}
              className="border align-items-center rounded-1 mt-4  mx-2 d-flex gap-4 p-3"
            >
              <img
                src={item.image}
                alt={item.title}
                style={{ width: "100px", height: "100px" }}
              />

              <div>
                <div className="d-flex gap-5 ">
                  <h5 className="mt-3" style={{ fontSize: "18px" }}>
                    {item.title.slice(0, 20)}
                  </h5>
                  <button
                    className="btn h-25"
                    onClick={() => removeCart(item.id)}
                  >
                    <i className="bi bi-x-lg text-danger"></i>
                  </button>
                </div>
                <p>{item.description.slice(0, 30)}</p>
                <div className="d-flex align-items-center gap-4 justify-content-between mt-2">
                  <h5 className="mb-0" style={{ fontSize: "18px" }}>
                    Rs {item.price} /-
                  </h5>

                  <div className="d-flex align-items-center gap-1">
                    <button className="btn btn-danger fw-bold px-2 py-1">
                      −
                    </button>
                    <button
                      className="btn btn-light border fw-bold px-2 py-1"
                      style={{ minWidth: "40px" }}
                    >
                      {item.qty || 1}
                    </button>
                    <button className="btn btn-danger fw-bold px-2 py-1">
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Cart;
