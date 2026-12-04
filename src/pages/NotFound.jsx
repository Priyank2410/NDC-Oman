import React from 'react'
import './NotFound.css'

const NotFound = () => {
  return (
    <div className="page-notfound">
        {/* HEADER / NAVBAR */}
    <div id="header">
        <div className="header-container">
            <div className="header-left">
                <img className="logo" src="/about-images/NDC-logo-Eng 1.png" alt="NDC Logo" />
            </div>

            <div className="header-right">
                <div className="nevbar">
                    <a href="/">Home</a>
                    <a href="/about">Our Story</a>
                    <a href="/fabric" className="dropdown-link">Our Business <span className="arrow"><img src="/404-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                    <a href="/invester">Investors</a>
                    <a href="/careers">Careers</a>
                    <div className="media-dropdown-wrapper">
                        <a href="/news" className="dropdown-link">Media <span className="arrow"><img src="/404-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                        <div className="media-dropdown-menu">
                            <a href="/news" className="media-dropdown-item">News & Updates</a>
                            <a href="/blog" className="media-dropdown-item">Blogs</a>
                            <a href="/detail" className="media-dropdown-item">Detail</a>
                        </div>
                    </div>
                    <a href="/contact" className="btn-contact">Contact Us</a>
                    <a href="/cart" className="cart-link" title="Shopping Cart" aria-label="Shopping Cart"><img src="/404-images/cart.png" alt="Shopping Cart" className="cart-icon" /><span className="cart-count-badge">0</span></a>
                </div>
            </div>
        </div>
    </div>

    {/* MAIN CONTENT */}
    <div id="content">
        {/* BOX 1: 404 ERROR BOX */}
        <div className="box1">
            {/* 404 Visual with Bubble in Center */}
            <div className="error-visual">
                <span className="num">4</span>
                <div className="bubble-container">
                    <img className="bubble bubble1 bubble1-img" src="/404-images/bubble1.png" alt="0 Bubble" />
                    <img className="bubble bubble2 bubble2-img" src="/404-images/bubble2.png" onError={(e) => { e.currentTarget.src = '/404-images/bubble1.png'; }} alt="bubble 2" />
                    <img className="bubble bubble3 bubble3-img" src="/404-images/bubble3.png" onError={(e) => { e.currentTarget.src = '/404-images/bubble1.png'; }} alt="bubble 3" />
                    <img className="bubble bubble4 bubble4-img" src="/404-images/bubble4.png" onError={(e) => { e.currentTarget.src = '/404-images/bubble1.png'; }} alt="bubble 4" />
                </div>
                <span className="num">4</span>
            </div>

            {/* Error Heading */}
            <h1 className="error-heading">Sorry, We couldn't find that page</h1>

            {/* Error Description */}
            <p className="error-message">
                The page you're looking for may have been moved or no longer exists.<br />
                But no worries, there's plenty more to explore.<br />
                Feel free to head back to the homepage by clicking the link below.
            </p>

            {/* Back to Home Action Button */}
            <a href="/" className="btn-back-home">
                <span>Back to Home</span>
                <span className="corner-triangle"></span>
            </a>
        </div>
    </div>

    {/* SIGNUP / FOOTER SECTION */}
    <div className="signup-footer-section">
        <h2 className="footer-title">Let's keep the conversation going.<br />We're just a tap away.</h2>

        <div className="footer-content">
            {/* Moon Logo */}
            <div className="footer-logo-col">
                <img className="moonlogo" src="/home-images/moonlogo.png" alt="Moon Logo" />
            </div>

            {/* Quick Links */}
            <div className="footer-links-col">
                <h4 className="footer-col-title">Quick Links</h4>
                <ul className="footer-links">
                    <li><a href="/">Home</a></li>
                    <li><a href="/about">Our Story</a></li>
                    <li><a href="/blog">Our Business</a></li>
                    <li><a href="#">Consumer Care</a></li>
                    <li><a href="#">Aqua Petro Chemicals</a></li>
                    <li><a href="/invester">Investors</a></li>
                    <li><a href="/careers">Careers</a></li>
                    <li><a href="/blog">Media</a></li>
                    <li><a href="/contact">Contact Us</a></li>
                </ul>
            </div>

            {/* Newsletter Sign-Up */}
            <div className="footer-newsletter-col">
                <h4 className="footer-col-title">Newsletter Sign-Up</h4>
                <form className="signup-form" onSubmit={(e) => e.preventDefault()}>
                    <input type="email" className="signup-input" placeholder="Your Email Address" required />
                    <button type="submit" className="signup-btn">
                        <span>Sign up</span>
                        <span className="corner-triangle"></span>
                    </button>
                </form>
            </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-line">
            <div className="footer-bottom-links">
                <a href="#">Terms &amp; Conditions</a>
                <span className="dot">•</span>
                <a href="#">Privacy Policy</a>
            </div>
            <p className="footer-copyright">
                All rights reserved &copy; 2024 National Detergent Company SAOG
            </p>
        </div>
    </div>
    </div>
  )
}

export default NotFound