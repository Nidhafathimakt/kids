import React, { useEffect, useState } from "react";

function Wishlist({ setShowWishlist, wishlist, setWishlist }) {
  const [slideIn, setSlideIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlideIn(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setSlideIn(false);
    setTimeout(() => setShowWishlist(false), 400);
  };

  const removeWishlist = (id) => {
    const updated = wishlist.filter((item) => item.id != id);
    setWishlist(updated);
  };
  return (
    <div
      style={{
        position: "absolute",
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
        className="wishlist-page"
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
          <h4>Wishlist</h4>
          <button className="btn btn-sm" onClick={handleClose}>
            <i className="fa-solid fa-xmark fa-xl text-danger"></i>
          </button>
        </div>
        {wishlist.length === 0 ? (
          <p className="container">No items yet</p>
        ) : (
          wishlist.map((item) => (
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
                <h5 className=" mb-4 " style={{ fontSize: "18px" }}>
                  {item.title.slice(0, 20)}
                </h5>
                <h5 className="mb-1" style={{ fontSize: "18px" }}>
                  Rs {item.price} /-
                </h5>
              </div>
              <button
                onClick={() => removeWishlist(item.id)}
                className="btn btn-sm btn-outline-danger mt-5"
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Wishlist;
