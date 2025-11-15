import React from "react";
import "./App.css";
import Home from "./Pages/Home";
import { Route, Routes} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { ToastContainer } from "react-toastify";


function App() {

  return (
    <>
     <Home/> 
     <ToastContainer position="top-center" closeOnClick />
    </>
  );
}
export default App;



