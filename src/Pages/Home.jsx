import React, { useEffect, useState } from "react";
import Product from "../Components/Product";
import Header from "../Components/Header";
import Cart from "../Components/Cart";
import Wishlist from "../Components/Wishlist";
import { toast } from "react-toastify";

function Home() {
  const [product, setProduct] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [liked, setLiked] = useState([]);
  const [searchList, setSearchList] = useState([]);
  const [showInput, setShowInput] = useState(false);
  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=12")
      .then((response) => response.json())
      .then((data) => setProduct(data));
  }, []);
  const addToCart = (id) => {
    const result = product.find((value) => value.id === id);
    const exist = cartItems.some((item) => item.id === id);

    if (!exist) {
      const updatedCart = [...cartItems, result];
      console.log("updated", updatedCart);

      setCartItems(updatedCart);

      toast.success("Added to Cart!");
    } else {
      toast.error("Already in Cart!");
    }
  };
  console.log("iteme===", cartItems);

  const addToWishlist = (id) => {
    const result = product.find((value) => value.id === id);
    const exist = wishlist.some((item) => item.id === id);

    if (!exist) {
      const updatedWishlist = [...wishlist, result];
      setWishlist(updatedWishlist);
      toast.success("Added to Wishlist!");
    } else {
      toast.error("Already in Wishlist!");
      setLiked((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    }
  };

  return (
    <>
      <Header
        setShowCart={setShowCart}
        setShowWishlist={setShowWishlist}
        product={product}
        setSearchList={setSearchList}
        showInput={showInput}
        setShowInput={setShowInput}
      />
      {showCart && (
        <Cart
          setShowCart={setShowCart}
          cartItems={cartItems}
          setCartItems={setCartItems}
        />
      )}
      {showWishlist && (
        <Wishlist
          setShowWishlist={setShowWishlist}
          wishlist={wishlist}
          setWishlist={setWishlist}
        />
      )}
      <Product
        product={showInput ? searchList : product}
        addToCart={addToCart}
        addToWishlist={addToWishlist}
        liked={liked}
      />
    </>
  );
}
export default Home;
