import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Header({
  setShowCart,
  setShowWishlist,
  product,
  setShowInput,
  showInput,
  setSearchList,
}) {
  const [showToggle, setShowToggle] = useState(false);
  const [searchData, setSearchData] = useState("");
  const handleShowToggle = () => {
    setShowToggle(!showToggle);
  };
  const handleShowInput = () => {
    setShowInput(!showInput);
  };

  const searchHandle = (e) => {
    const value = e.target.value;
    setSearchData(value);
    const filtered = product.filter((item) =>
      item.title.toLowerCase().includes(value.toLowerCase())
    );
    setSearchList(filtered);
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg d-flex container justify-content-between">
        <div className="nav-logo ms-2 mt-2">
          <h1>Kiddy</h1> <p>DRESSES</p>
        </div>
        <button
          className="navbar-toggler"
          type="button"
          aria-expanded={showToggle}
          onClick={handleShowToggle}
        >
          <i className="bi bi-list"></i>
        </button>
        <div
          className={`collapse  navbar-collapse justify-content-end ${
            showToggle ? "show" : ""
          }`}
          id="navbarNav"
        >
          <ul className="d-flex list-unstyled gap-4 align-items-center mb-0 me-3">
            {showInput && (
              <li>
                <input
                  type="text"
                  placeholder="Search"
                  onChange={searchHandle}
                  value={searchData}
                  className="inputBox rounded-3 border border-1 ps-3 p-1 border-black"
                />
              </li>
            )}
            <li>
              <i onClick={handleShowInput} className="bi bi-search"></i>
            </li>
            <li>
              <i onClick={() => setShowCart(true)} className="bi bi-bag"></i>
            </li>
            <li>
              <i className="bi bi-bell"></i>
            </li>
            <li>
              <i
                onClick={() => setShowWishlist(true)}
                className="bi bi-heart"
              ></i>
            </li>
            <li>
              <i className="fa-regular fa-user fw-light"></i>
            </li>
          </ul>
        </div>
      </nav>
      <div className="kiddy">
        <div className="category container">
          <hr className="mb-0" />
          <ul className="d-flex gap-5 list-unstyled justify-content-center mt-1 mb-1">
            <li>BABIES</li> <li>BOYS</li> <li>GIRLS</li>
          </ul>
          <hr className="mt-0" />
        </div>
        <div className="carousel">
          <div className="barcode ">
            <img
              src="/public/R-removebg-preview.png"
              className="mt-3"
              alt=""
              width={200}
            />
          </div>
          <div className="off-txt">
            <h3 className="fw-medium mb-0 ">UPTO</h3>
            <h2 className=" mt-0 mb-0">40%</h2>
            <h4 className="fw-medium ">OFFER</h4>
          </div>
        </div>
        <div className="categories container d-flex gap-5 ms-5 mt-4">
          <h2 className="fw-light">Our Top Categories</h2>
          <div className="filter d-flex gap-2 fw-normal">
            <p className="my-1">Sorted By:</p>
            <button className="category-btn border rounded-1 px-2 py-0 bg-white border-1 border-black">
              All Category <i className="fa-solid fa-sliders"></i>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default Header;
