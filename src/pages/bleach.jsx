import React, { useState } from 'react'
import './bleach.css'

const packagingSpecs = {
  '4*1gallon': {
    dimensions: '425 * 220 * 125',
    fcl20: '1188',
    fcl40: '2778'
  },
  '12*1L': {
    dimensions: '362 * 253 * 307',
    fcl20: '1008',
    fcl40: '2060'
  },
  '24*500ml': {
    dimensions: '377 * 311 * 242',
    fcl20: '945',
    fcl40: '2124'
  }
}

const Bleach = () => {
  const [selectedPack, setSelectedPack] = useState('4*1gallon')
  return (
    <div className="page-bleach page-bahar">
        {/* HEADER / NAVBAR */}
    <div id="header">
        <div className="header-container">
            <div className="header-left">
                <img className="logo" src="/about-images/NDC-logo-Eng 1.png" alt="NDC Logo" />
                <div className="breadcrumb">
                    <a href="/">Home</a> <span>&gt;</span>
                    <a href="/fabric">Our Business</a> <span>&gt;</span>
                    <span className="current">Bahar Bleach</span>
                </div>
            </div>

            <div className="header-right">
                <div className="nevbar">
                    <a href="/">Home</a>
                    <a href="/about">Our Story</a>
                    <a href="/fabric" className="active dropdown-link">Our Business <span className="arrow"><img src="/bleach-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                    <a href="/invester">Investors</a>
                    <a href="/careers">Careers</a>
                    <div className="media-dropdown-wrapper">
                        <a href="/news" className="dropdown-link">Media <span className="arrow"><img src="/bleach-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                        <div className="media-dropdown-menu">
                            <a href="/news" className="media-dropdown-item">News & Updates</a>
                            <a href="/blog" className="media-dropdown-item">Blogs</a>
                            <a href="/detail" className="media-dropdown-item">Detail</a>
                        </div>
                    </div>
                    <a href="/contact" className="btn-contact">Contact Us</a>
                    <a href="/cart" className="cart-link" title="Shopping Cart" aria-label="Shopping Cart"><img src="/bleach-images/cart.png" alt="Shopping Cart" className="cart-icon" /><span className="cart-count-badge">0</span></a>
                </div>
            </div>
        </div>
    </div>

    {/* MAIN CONTENT */}
    <div id="content">
        {/* BOX 1: HERO BANNER */}
        <div className="box1">
            <img 
                className="baharimg1" 
                src="/bleach-images/bleachPageImage.png" 
                onError={(e) => { e.currentTarget.src = '/fabric-images/bleachImg.png'; }} 
                alt="Bahar Bleach Background" 
            />
            
            <div className="box1-content">
                <h1 className="head1" dangerouslySetInnerHTML={{ __html: 'Bahar Bleach<br />Pure Whitening & Care' }} />
                <div className="hero-btn-row">
                    <button type="button" className="btn-shop-now">
                        <span>Shop Now</span>
                        <span className="corner-triangle"></span>
                    </button>
                    <button type="button" className="btn-add-to-cart">
                        <span>Add to Cart</span>
                    </button>
                </div>
            </div>
        </div>

        {/* BOX 2: PRODUCT OVERVIEW & FEATURES */}
        <div className="box2">
            <div className="box2-img-wrap">
                <img 
                    className="baharImg2" 
                    src="/bleach-images/bleachRBG.png" 
                    onError={(e) => { e.currentTarget.src = '/fabric-images/fabricImg7.png'; }} 
                    alt="Bahar Bleach Packshot" 
                />
            </div>

            <div className="box2-content">
                <div className="category-info">
                    <span className="cat-label">Categories</span>
                    <span className="cat-name">Household Bleach & Disinfectant</span>
                </div>

                <h2 className="head2">Bahar Bleach</h2>

                <p className="pera1">Bahar Bleach gives your white clothes a sparkling whiteness, complete stain removal and total disinfection.</p>

                <ul className="features-list">
                    <li>Gives your white clothes a sparkling whiteness, complete stain removal and total disinfection.</li>
                    <li>Can also be used for disinfecting and cleaning toilets, bathtubs, tiles, shower sinks and floor.</li>
                    <li>Powerful whitening and stain-fighting action on white linens and cottons.</li>
                    <li>Total surface and fabric disinfection for complete home hygiene.</li>
                </ul>
                <button type="button" className="btn-add-to-cart-box2"><span>Add to Cart</span></button>
            </div>
        </div>

        {/* BOX 3: PACKAGE SPECIFICATIONS & PROMO IMAGE */}
        <div className="box3">
            <div className="box3-left">
                <h2 className="head3">Package<br />Specifications</h2>

                <div className="packaging-dropdown-wrap">
                    <label className="dropdown-label" htmlFor="packagingSelect">Select Packaging</label>
                    <div className="dropdown-box">
                        <select 
                            id="packagingSelect" 
                            className="packaging-select" 
                            value={selectedPack} 
                            onChange={(e) => setSelectedPack(e.target.value)}
                        >
                            <option value="4*1gallon">4 * 1 gallon</option>
                            <option value="12*1L">12 * 1 Ltr</option>
                            <option value="24*500ml">24 * 500 ml</option>
                        </select>
                        <span className="dropdown-arrow"><img src="/fabric-images/dropdown.png" alt="Dropdown" /></span>
                    </div>
                </div>

                <div className="specs-table">
                    <div className="specs-header-row">
                        <div className="spec-col-header">Outer Dimensions</div>
                        <div className="spec-col-header">20 FT FCL</div>
                        <div className="spec-col-header">40 FT HC FCL</div>
                    </div>
                    <div className="specs-value-row">
                        <div className="spec-col-value">{packagingSpecs[selectedPack].dimensions}</div>
                        <div className="spec-col-value">{packagingSpecs[selectedPack].fcl20}</div>
                        <div className="spec-col-value">{packagingSpecs[selectedPack].fcl40}</div>
                    </div>
                </div>
            </div>

            <div className="box3-right">
                <img className="baharImg3" src="/fabric-images/bleachImg.png" alt="Bahar Bleach Promo" />
            </div>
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

            {/* Follow us on */}
            <div className="footer-social-col">
                <h4 className="footer-col-title">Follow us on</h4>
                <div className="social-icons">
                    <a href="#" className="social-icon">f</a>
                    <a href="#" className="social-icon">ig</a>
                    <a href="#" className="social-icon">in</a>
                    <a href="#" className="social-icon">x</a>
                    <a href="#" className="social-icon">&#9654;</a>
                </div>
            </div>
        </div>

        {/* Bottom Divider & Copyright */}
        <div className="footer-bottom-line">
            <span className="copyright">2025 &copy; ndcoman.com</span>
            <span className="agency-credit">Website Agency Tonic Worldwide</span>
        </div>
    </div>
    </div>
  )
}

export default Bleach
