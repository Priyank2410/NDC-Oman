import React from 'react'
import './thankyou.css'

const thankyou = () => {
  return (
    <div className="page-thankyou">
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
                    <a href="/fabric" className="dropdown-link">Our Business <span className="arrow"><img src="/thankyou-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                    <a href="/invester">Investors</a>
                    <a href="/careers">Careers</a>
                    <div className="media-dropdown-wrapper">
                        <a href="/news" className="dropdown-link">Media <span className="arrow"><img src="/thankyou-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                        <div className="media-dropdown-menu">
                            <a href="/news" className="media-dropdown-item">News & Updates</a>
                            <a href="/blog" className="media-dropdown-item">Blogs</a>
                            <a href="/detail" className="media-dropdown-item">Detail</a>
                        </div>
                    </div>
                    <a href="/contact" className="btn-contact">Contact Us</a>
                    <a href="/cart" className="cart-link" title="Shopping Cart" aria-label="Shopping Cart"><img src="/thankyou-images/cart.png" alt="Shopping Cart" className="cart-icon" /><span className="cart-count-badge">0</span></a>
                </div>
            </div>
        </div>
    </div>

    {/* MAIN CONTENT */}
    <div id="content">
        {/* BOX 1: THANK YOU CARD */}
        <div className="box1">
            {/* Bubble with Thumbs-up Icon */}
            <div className="thank-bubble-wrapper">
                <div className="bubble-circle">
                    <img src="/thankyou-images/bubble1.png" alt="Bubble" className="bubble-bg-img" onError={(e) => { e.currentTarget.src = '/404-images/bubble1.png'; }} />
                    <div className="thumb-icon">
                        <svg viewBox="0 0 24 24" className="svg-thumb">
                            <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
                        </svg>
                    </div>
                </div>
            </div>

            {/* Title */}
            <h1 className="thank-heading">Thank You!</h1>

            {/* Subtitle */}
            <p className="thank-subtitle">
                We truly appreciate your interest in<br />
                <span className="product-name">&lt;Product Name / Request&gt;</span>
            </p>

            {/* Description */}
            <p className="thank-description">
                Our team has received your request and will get back to you shortly with more details.
            </p>

            {/* Action Button */}
            <a href="/" className="btn-ok">
                <span>OK</span>
                <span className="corner-triangle"></span>
            </a>
        </div>
    </div>
    </div>
  )
}

export default thankyou