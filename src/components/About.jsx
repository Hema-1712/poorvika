import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import image from '../assets/images/a.jpg';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Signin() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



 

  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'lemonchiffon' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        POORVIKA
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-black d-flex align-items-center">Our Shop</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-black d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-black d-flex align-items-center">Get in Touch</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/track" className="nav-link text-black d-flex align-items-center">Track By Order</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-black d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-black d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        {/* Cart Icon */}
        <li className="nav-item mx-2 mb-3">
          <Link
            to="/cart"
            className="btn btn-warning fw-bold d-flex align-items-center"
            style={{ fontSize: "1.2rem" }}
          >
            🛒
          </Link>
        </li>

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>

 <div className="container mt-5 mb-5">
<div className="row align-items-center">
<div className="col-md-6 mb-4 mb-md-0">
<h2 className="fw-bold text-primary mb-3">About Us</h2>
<p>
At <strong>POORVIKA</strong>, we believe that a mobile phone is more than just a device –
it’s your gateway to staying connected, informed, and entertained. Our mission is to bring you the
<strong> latest smartphones, accessories, and gadgets</strong> at the best prices, backed by trusted
service and expert guidance.
</p>
<p>
Whether you’re looking for the newest flagship phone, a budget-friendly option, or reliable mobile
accessories, we’ve got you covered.
</p>
<ul className="list-unstyled mt-3">
<li>✅ Wide selection of top brands</li>
<li>✅ Genuine products with warranty</li>
<li>✅ Competitive pricing & exciting offers</li>
<li>✅ Expert staff to help you choose</li>
<li>✅ Excellent after-sales support</li>
</ul>
<p className="mt-3">
We are committed to delivering not just phones, but a <strong>complete mobile experience</strong>. Every customer is family – and your satisfaction is our top priority.
</p>
<a href="#shop" className="btn btn-primary mt-3">Shop Now</a>
</div>
<div className="col-md-6">
<img
src={image}
alt="Mobile Store"
className="img-fluid rounded shadow"
/>
</div>
</div>
</div>
    
     <div className="container mt-5 mb-5">
        <h2 className="fw-bold text-center text-primary mb-4">Our Vision & Mission</h2>
        <div className="row g-4">
          {/* Vision */}
          <div className="col-md-6">
            <div className="p-4 border rounded shadow-sm h-100">
              <h3 className="fw-bold text-success mb-3">Our Vision</h3>
              <p>
                To become the most trusted and customer-friendly mobile store by 
                providing innovative products, reliable services, and a seamless 
                shopping experience that connects people to technology.
              </p>
            </div>
          </div>

          {/* Mission */}
          <div className="col-md-6">
            <div className="p-4 border rounded shadow-sm h-100">
              <h3 className="fw-bold text-success mb-3">Our Mission</h3>
              <p>
                To make the latest mobile technology accessible to everyone at 
                affordable prices, while ensuring product authenticity, 
                exceptional customer service, and lifelong support.
              </p>
            </div>
          </div>
        </div>
      </div>
  
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               POORVIKA
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
                <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
              <li><a href="#" >Terms & Conditions</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
                            <li><a href="#" >Quality Check</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p> POORVIKA &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Signin;
  