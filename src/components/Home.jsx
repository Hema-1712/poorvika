import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/m1.webp'; 
import image2 from '../assets/images/m2.webp'; 
import image3 from '../assets/images/m3.webp'; 
import image4 from '../assets/images/m4.webp'; 
import image5 from '../assets/images/m5.webp'; 
import image6 from '../assets/images/m6.webp'; 
import image7 from '../assets/images/m7.webp'; 
import image8 from '../assets/images/m8.webp'; 
import image9 from '../assets/images/h2.webp'; 
import image10 from '../assets/images/s1.webp'; 
import img1 from '../assets/images/f1.png';
import img2 from '../assets/images/f2.png';
import img3 from '../assets/images/f3.png';
import img4 from '../assets/images/b1.webp'; 
import img5 from '../assets/images/b2.webp'; 
import img6 from '../assets/images/b3.webp'; 
import img7 from '../assets/images/b4.webp'; 

function Signin() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


  const services = [
    {
      icon: "🔧",
      title: "Mobile Repair",
      desc: "Quick and reliable repair services for all major brands."
    },
    {
      icon: "📱",
      title: "Screen Replacement",
      desc: "Original screens with warranty for cracked or broken displays."
    },
    {
      icon: "💾",
      title: "Data Transfer",
      desc: "Seamless data transfer when upgrading to a new phone."
    },
    {
      icon: "⚡",
      title: "Software Updates",
      desc: "Get the latest OS and security updates installed easily."
    },
    {
      icon: "♻️",
      title: "Exchange Program",
      desc: "Trade-in your old mobile for discounts on new purchases."
    },
    {
      icon: "🔋",
      title: "Battery Replacement",
      desc: "Genuine battery replacement with warranty for long life."
    }
  ];

  const brands = [
    { name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
    { name: "Samsung", logo: img4 },
    { name: "realme", logo: img7 },
    { name: "Xiaomi", logo: "https://upload.wikimedia.org/wikipedia/commons/2/29/Xiaomi_logo.svg" },
    { name: "Oppo", logo: img5 },
    { name: "Vivo", logo: img6 }
  ];

 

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

 
      <div id="manualCarousel" className="carousel slide mt-4 mb-5" data-bs-ride="carousel">
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <img src={image1} className="d-block w-100" alt="Slide 1" />
                  </div>
                  <div className="carousel-item">
                    <img src={image2} className="d-block w-100" alt="Slide 2" />
                  </div>
                  <div className="carousel-item">
                    <img src={image3} className="d-block w-100" alt="Slide 3" />
                  </div>
                  <div className="carousel-item">
                    <img src={image4} className="d-block w-100" alt="Slide 3" />
                  </div> <div className="carousel-item">
                    <img src={image5} className="d-block w-100" alt="Slide 3" />
                  </div> <div className="carousel-item">
                    <img src={image6} className="d-block w-100" alt="Slide 3" />
                  </div>
                  <div className="carousel-item">
                    <img src={image7} className="d-block w-100" alt="Slide 3" />
                  </div>
                  <div className="carousel-item">
                    <img src={image8} className="d-block w-100" alt="Slide 3" />
                  </div>
                </div>
        
                <button className="carousel-control-prev" type="button" data-bs-target="#manualCarousel" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#manualCarousel" data-bs-slide="next">
                  <span className="carousel-control-next-icon"></span>
                </button>
        
                <div className="carousel-indicators">
                  <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="0" className="active"></button>
                  <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="1"></button>
                  <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="2"></button>
                                <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="3"></button>
                  <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="4"></button>
                  <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="5"></button>
                      <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="6"></button>
                  <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="7"></button>

                </div>
              </div>
      
      <div className="container mt-5 mb-5">
          <h1 className="fw-bold display-4">Welcome to Your Mobile Store</h1>
          <p className="lead mt-3">
            Discover the latest smartphones, accessories & unbeatable deals – all in one place.
          </p>
          <Link to="/shop" className="btn btn-primary btn-lg mt-3">
            Shop Now
          </Link>
          <Link to="/contact" className="btn btn-warning btn-lg mt-3 ms-3">
            Contact Us
          </Link>
        </div>

     
        <div className="container mt-5 mb-5">
          <h2 className="fw-bold text-center text-primary mb-4">Featured Products</h2>
          <div className="row g-4">
            {[
              { name: "iPhone 15 Pro", price: "₹1,20,000", img: img2},
              { name: "Samsung Galaxy S23", price: "₹85,000", img: img1 },
              { name: "OnePlus 11", price: "₹58,000", img: img3 }
            ].map((product, index) => (
              <div className="col-md-4" key={index}>
                <div className="card shadow-sm h-100">
                  <img src={product.img} className="img-fluid" alt={product.name} />
                  <div className="card-body text-center">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="text-success fw-bold">{product.price}</p>
                    <Link to="/contact" className="btn btn-outline-primary btn-sm">
                      Buy Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      <div className="container mt-5 mb-5">
        <h2 className="fw-bold text-center text-primary mb-4">Our Services</h2>
        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-4" key={index}>
              <div className="card h-100 text-center shadow-sm border-0">
                <div className="card-body">
                  <div style={{ fontSize: "2.5rem" }}>{service.icon}</div>
                  <h5 className="card-title mt-3 fw-bold">{service.title}</h5>
                  <p className="card-text text-muted">{service.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
   
  


      <div className="container text-center mt-5 mb-5">
        <h2 className="fw-bold text-primary mb-4">Brands We Deal With</h2>
        <div className="row g-4 justify-content-center">
          {brands.map((brand, index) => (
            <div className="col-6 col-md-2" key={index}>
              <div className="p-3 bg-light rounded shadow-sm h-100 d-flex align-items-center justify-content-center">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="img-fluid"
                  style={{ maxHeight: "50px" }}
                />
              </div>
              <p className="mt-2 fw-bold text-muted">{brand.name}</p>
            </div>
          ))}
        </div>
      </div>


<div className="container">
    <img src={image9} alt="image" className='img-fluid' style={{borderRadius:'12px'}}/>
</div>
  <section className="py-5 bg-light" id="testimonials">
  <div className="container text-center">
    <h2 className="fw-bold text-primary mb-4">What Our Customers Say</h2>
    <div className="row g-4">
      {[
        { name: "Amit Sharma", review: "Great store! Bought my iPhone here at the best price." },
        { name: "Priya Singh", review: "Very helpful staff and fast delivery." },
        { name: "Rahul Verma", review: "Loved the customer support. Highly recommended!" }
      ].map((t, i) => (
        <div className="col-md-4" key={i}>
          <div className="p-4 bg-white shadow-sm rounded">
            <p className="mb-2">“{t.review}”</p>
            <h6 className="fw-bold text-success">- {t.name}</h6>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
<div className="container mt-5 mb-5">
    <img src={image10} alt="image" className='img-fluid' style={{borderRadius:'12px'}}/>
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
  