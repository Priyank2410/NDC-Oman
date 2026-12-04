import React, { useState } from 'react'
import './ayam.css'

const packagingSpecs = {
  '60*120gms': {
    dimensions: '543 * 223 * 295',
    fcl20: '700',
    fcl40: '1680'
  },
  '24*350gms': {
    dimensions: '300 * 245 * 410',
    fcl20: '900',
    fcl40: '2214'
  },
  '8*1.5kg': {
    dimensions: '517 * 292 * 307',
    fcl20: '616',
    fcl40: '1472'
  }
}

const Ayam = () => {
  const [selectedPack, setSelectedPack] = useState('60*120gms')
  return (
    <div className="page-ayam page-bahar">
        {/* HEADER / NAVBAR */}
    <div id="header">
        <div className="header-container">
            <div className="header-left">
                <img className="logo" src="/about-images/NDC-logo-Eng 1.png" alt="NDC Logo" />
                <div className="breadcrumb">
                    <a href="/">Home</a> <span>&gt;</span>
                    <a href="/fabric">Our Business</a> <span>&gt;</span>
                    <span className="current">Ayam Detergent</span>
                </div>
            </div>

            <div className="header-right">
                <div className="nevbar">
                    <a href="/">Home</a>
                    <a href="/about">Our Story</a>
                    <a href="/fabric" className="active dropdown-link">Our Business <span className="arrow"><img src="/ayam_images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                    <a href="/invester">Investors</a>
                    <a href="/careers">Careers</a>
                    <div className="media-dropdown-wrapper">
                        <a href="/news" className="dropdown-link">Media <span className="arrow"><img src="/ayam_images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                        <div className="media-dropdown-menu">
                            <a href="/news" className="media-dropdown-item">News & Updates</a>
                            <a href="/blog" className="media-dropdown-item">Blogs</a>
                            <a href="/detail" className="media-dropdown-item">Detail</a>
                        </div>
                    </div>
                    <a href="/contact" className="btn-contact">Contact Us</a>
                    <a href="/cart" className="cart-link" title="Shopping Cart" aria-label="Shopping Cart"><img src="/ayam_images/cart.png" alt="Shopping Cart" className="cart-icon" /><span className="cart-count-badge">0</span></a>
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
                src="/ayam_images/ayamPageImage.png" 
                onError={(e) => { e.currentTarget.src = '/fabric-images/ayamImg.png'; }} 
                alt="Ayam Detergent Background" 
            />
            
            <div className="box1-content">
                <h1 className="head1" dangerouslySetInnerHTML={{ __html: 'Ayam Power<br />Detergent Powder' }} />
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
                    src="/ayam_images/ayamRBG.png" 
                    onError={(e) => { e.currentTarget.src = '/fabric-images/fabricImg6.png'; }} 
                    alt="Ayam Detergent Packshot" 
                />
            </div>

            <div className="box2-content">
                <div className="category-info">
                    <span className="cat-label">Categories</span>
                    <span className="cat-name">Powder Detergent / Fabric Care</span>
                </div>

                <h2 className="head2">Ayam Detergent</h2>

                <p className="pera1">Ayam promise exceptional &apos;value for money&apos;. They offer superior cleaning power and are highly popular in its export markets. They can be ideally used in top loading washing machines and for hand washing of clothes.</p>

                <ul className="features-list">
                    <li>Ayam promise exceptional &apos;value for money&apos;.</li>
                    <li>They offer superior cleaning power and are highly popular in its export markets.</li>
                    <li>They can be ideally used in top loading washing machines and for hand washing of clothes.</li>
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
                            <option value="60*120gms">60 * 120 gms</option>
                            <option value="24*350gms">24 * 350 gms</option>
                            <option value="8*1.5kg">8 * 1.5 kg</option>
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
                <img className="baharImg3" src="/fabric-images/ayamImg.png" alt="Ayam Detergent Promo" />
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

export default Ayam
