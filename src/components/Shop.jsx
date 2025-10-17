import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import image10 from '../assets/images/h3.webp';
import image11 from '../assets/images/s2.webp';
import image12 from '../assets/images/s3.webp';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/p1.png';
import img2 from '../assets/images/p2.png';
import img3 from '../assets/images/p3.png';
import img4 from '../assets/images/p4.webp';
import img5 from '../assets/images/p5.png';
import img6 from '../assets/images/p6.png';
import img7 from '../assets/images/p7.png';
import img8 from '../assets/images/p8.png';
import img9 from '../assets/images/p9.png';
import img10 from '../assets/images/p10.png';
import img11 from '../assets/images/p11.png';
import img12 from '../assets/images/p12.png';
import img13 from '../assets/images/p13.png';
import img14 from '../assets/images/p14.png';
import img15 from '../assets/images/p15.png';
import img16 from '../assets/images/p16.png';

function Signin() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


  const offers = [
    {
      title: "🎉 Festive Sale",
      desc: "Flat 15% OFF on all smartphones this Diwali season!",
      badge: "Limited Time"
    },
    {
      title: "📱 Exchange Offer",
      desc: "Exchange your old mobile and get up to ₹10,000 off on new models.",
      badge: "Best Deal"
    },
    {
      title: "💳 Easy EMI",
      desc: "0% Interest EMI available on leading credit cards & Bajaj Finserv.",
      badge: "No Cost EMI"
    },
    {
      title: "🎧 Accessories Combo",
      desc: "Buy 2 accessories & get 1 free. Applicable on earphones & chargers.",
      badge: "Hot Offer"
    }
  ];


  const stats = [
    { number: "10,000+", label: "Mobiles Sold", icon: "📱" },
    { number: "5,000+", label: "Happy Customers", icon: "😊" },
    { number: "15+", label: "Years of Service", icon: "🏆" },
    { number: "100+", label: "Top Brands", icon: "⭐" }
  ];
const jobs = [
    {
      title: "Sales Executive",
      type: "Full-Time",
      location: "Chennai",
      desc: "Engage with customers, explain product features, and achieve sales targets."
    },
    {
      title: "Mobile Repair Technician",
      type: "Full-Time",
      location: "Bangalore",
      desc: "Diagnose and repair smartphones with hardware or software issues."
    },
    {
      title: "Customer Support Associate",
      type: "Part-Time",
      location: "Delhi",
      desc: "Assist customers with inquiries, order tracking, and after-sales support."
    },
    {
      title: "Digital Marketing Intern",
      type: "Internship",
      location: "Remote",
      desc: "Work on social media campaigns, SEO, and online promotions."
    }
  ];

   const allProducts = [
    { name: "iPhone 15 Pro", price: 129900, brand: "Apple", img: img1 },
    { name: "Samsung Galaxy S23", price: 79999, brand: "Samsung", img:img2 },
    { name: "Apple 3s Pro", price: 44999, brand: "Apple", img: img3 },
    { name: "Realme 12", price: 16999, brand: "Realme", img: img4 },
    { name: "Vivo 10", price: 32999, brand: "Vivo", img: img5 },
    { name: "Vivo V60", price: 28999, brand: "Vivo", img: img6 },
    { name: "Oppo Reno15", price: 18999, brand: "Oppo", img: img7 },
    { name: "Oneplus Cord", price: 25999, brand: "Oneplus", img: img8 },
    { name: "Realme 10 Pro", price: 15999, brand: "Realme", img: img9 },
    { name: "Vivo V29", price: 14999, brand: "Vivo", img: img10 },
    { name: "C type  Charger", price: 999, brand: "Charger", img: img11 },
    { name: "Redmi Charger", price: 899, brand: "Charger", img: img12},
    { name: "Zebronics 3C", price: 1999, brand: "charger", img: img13 },
    { name: "Zebronics Zeb", price: 1099, brand: "charger", img: img14 },
    { name: "Apple Charger", price: 8999, brand: "Charger", img: img15 },
    { name: "Powerup 4in 1 USB", price: 1999, brand: "Charger", img: img16 },

  ];

  const [brandFilter, setBrandFilter] = useState("All");
  const [sortOption, setSortOption] = useState("");

  const filteredProducts = allProducts
    .filter(product => brandFilter === "All" || product.brand === brandFilter)
    .sort((a, b) => {
      if (sortOption === "priceLowHigh") return a.price - b.price;
      if (sortOption === "priceHighLow") return b.price - a.price;
      return 0;
    });

  const brands = ["All", "Apple", "Samsung", "OnePlus", "Xiaomi", "Oppo", "Vivo","chargers"];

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
    <img src={image10} alt="image" className='img-fluid' style={{borderRadius:'12px'}}/>
</div>

 
      <div className="container mt-5 mb-5">
        <h2 className="fw-bold text-center text-primary mb-4">Our Shop</h2>

        {/* Filters & Sorting */}
        <div className="row mb-4">
          <div className="col-md-6 mb-2">
            <label className="form-label fw-bold">Filter by Brand:</label>
            <select
              className="form-select"
              value={brandFilter}
              onChange={e => setBrandFilter(e.target.value)}
            >
              {brands.map((b, i) => (
                <option key={i} value={b}>{b}</option>
              ))}
            </select>
          </div>
          <div className="col-md-6 mb-2">
            <label className="form-label fw-bold">Sort by Price:</label>
            <select
              className="form-select"
              value={sortOption}
              onChange={e => setSortOption(e.target.value)}
            >
              <option value="">Default</option>
              <option value="priceLowHigh">Low to High</option>
              <option value="priceHighLow">High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="row g-4">
          {filteredProducts.map((product, index) => (
            <div className="col-md-4 col-lg-3" key={index}>
              <div className="card h-100 shadow-sm border-0">
                <img src={product.img} className="card-img-top" alt={product.name} />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{product.name}</h5>
                  <p className="text-success fw-bold">₹{product.price.toLocaleString()}</p>
                  <button className="btn btn-primary btn-sm">Buy Now</button>
                </div>
              </div>
            </div>
          ))}

          {filteredProducts.length === 0 && (
            <div className="col-12 text-center mt-4">
              <p className="text-muted fw-bold">No products found for selected filters.</p>
            </div>
          )}
        </div>
      </div>
    

      <div className="container mt-5 mb-5">
        <h2 className="fw-bold text-center text-danger mb-4">
          💥 Offers & Promotions
        </h2>
        <div className="row g-4">
          {offers.map((offer, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div className="card shadow-sm h-100 border-0">
                <div className="card-body text-center">
                  <span className="badge bg-success mb-2">{offer.badge}</span>
                  <h5 className="card-title fw-bold">{offer.title}</h5>
                  <p className="card-text text-muted">{offer.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
  
<div className="container mt-5 mb-5">
    <img src={image11} alt="image" className='img-fluid' style={{borderRadius:'12px'}}/>
</div>
  

  
      <div className="container mt-5 mb-5">
        <h2 className="fw-bold text-center text-primary mb-4">Careers</h2>
        <p className="text-center text-muted mb-5">
          Join our team and be part of a growing mobile store delivering technology with trust.  
        </p>
        <div className="row g-4">
          {jobs.map((job, index) => (
            <div className="col-md-6" key={index}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <h5 className="fw-bold text-success">{job.title}</h5>
                  <p className="text-muted">{job.desc}</p>
                  <p>
                    <span className="badge bg-primary me-2">{job.type}</span>
                    <span className="badge bg-secondary">{job.location}</span>
                  </p>
                  <button className="btn btn-outline-primary btn-sm">
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    
<div className="container mt-5 mb-5">
    <img src={image12} alt="image" className='img-fluid' style={{borderRadius:'12px'}}/>
</div>
  
 

    <section className="py-5 bg-light" id="stats">
      <div className="container text-center">
        <h2 className="fw-bold text-primary mb-4">Our Achievements</h2>
        <div className="row g-4">
          {stats.map((item, index) => (
            <div className="col-6 col-md-3" key={index}>
              <div className="p-4 bg-white rounded shadow-sm h-100">
                <div style={{ fontSize: "2rem" }}>{item.icon}</div>
                <h3 className="fw-bold text-success mt-2">{item.number}</h3>
                <p className="text-muted">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
 

     
  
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
  