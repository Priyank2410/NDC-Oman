import React, { useState } from 'react'
import './gentil.css'

const Gentil = () => {
  const packagingSpecs = {
    '18*270ml': {
      label: '18 * 270 ml',
      dimensions: '298 * 278 * 160',
      fcl20: '1974',
      fcl40: '4692',
    },
    '12*500ml': {
      label: '12 * 500 ml',
      dimensions: '395 * 205 * 200',
      fcl20: '1694',
      fcl40: '3990',
    },
    '24*500ml': {
      label: '24 * 500 ml',
      dimensions: '377 * 311 * 242',
      fcl20: '945',
      fcl40: '2124',
    },
    '12*1ltr': {
      label: '12 * 1 ltr',
      dimensions: '362 * 253 * 307',
      fcl20: '1008',
      fcl40: '2060',
    },
    '8*1.75ltrs': {
      label: '8 * 1.75 ltrs',
      dimensions: '400 * 290 * 340',
      fcl20: '784',
      fcl40: '1680',
    },
    '6*2ltrs': {
      label: '6 * 2 ltrs',
      dimensions: '302 * 290 * 340',
      fcl20: '912',
      fcl40: '2100',
    },
  }

  const [selectedPack, setSelectedPack] = useState('18*270ml')

  return (
    <div className="page-gentil page-bahar">
        {/* HEADER / NAVBAR */}
    <div id="header">
        <div className="header-container">
            <div className="header-left">
                <img className="logo" src="/about-images/NDC-logo-Eng 1.png" alt="NDC Logo" />
                <div className="breadcrumb">
                    <a href="/">Home</a> <span>&gt;</span>
                    <a href="/fabric">Our Business</a> <span>&gt;</span>
                    <span className="current">Gentil Fabric Softener</span>
                </div>
            </div>

            <div className="header-right">
                <div className="nevbar">
                    <a href="/">Home</a>
                    <a href="/about">Our Story</a>
                    <a href="/fabric" className="active dropdown-link">Our Business <span className="arrow"><img src="/gentil-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                    <a href="/invester">Investors</a>
                    <a href="/careers">Careers</a>
                    <div className="media-dropdown-wrapper">
                        <a href="/news" className="dropdown-link">Media <span className="arrow"><img src="/gentil-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                        <div className="media-dropdown-menu">
                            <a href="/news" className="media-dropdown-item">News & Updates</a>
                            <a href="/blog" className="media-dropdown-item">Blogs</a>
                            <a href="/detail" className="media-dropdown-item">Detail</a>
                        </div>
                    </div>
                    <a href="/contact" className="btn-contact">Contact Us</a>
                    <a href="/cart" className="cart-link" title="Shopping Cart" aria-label="Shopping Cart"><img src="/gentil-images/cart.png" alt="Shopping Cart" className="cart-icon" /><span className="cart-count-badge">0</span></a>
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
                src="/gentil-images/gentilPageImage.png" 
                onError={(e) => { e.currentTarget.src = '/fabric-images/gentilImage.png'; }} 
                alt="Gentil Fabric Softener Background" 
            />
            
            <div className="box1-content">
                <h1 className="head1" dangerouslySetInnerHTML={{ __html: 'Gentil Fabric<br />Softener & Conditioner' }} />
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
                    src="/gentil-images/gentilRBG.png" 
                    onError={(e) => { e.currentTarget.src = '/fabric-images/fabricImg10.png'; }} 
                    alt="Gentil Fabric Softener Packshot" 
                />
            </div>

            <div className="box2-content">
                <div className="category-info">
                    <span className="cat-label">Categories</span>
                    <span className="cat-name">Fabric Softener / Luxury Care</span>
                </div>

                <h2 className="head2">Gentil Fabric Softener</h2>

                <p className="pera1">Gentil Fabric Softener works deep inside the fabric to untangle clothes that are made stiff from washing and makes them soft. The unique perfumes present in Gentil Fabric Softeners leave your clothes with a lasting freshness and fragrance.</p>

                <ul className="features-list">
                    <li>Works deep inside the fabric to untangle clothes that are made stiff from washing and makes them soft.</li>
                    <li>Unique perfumes present in Gentil Fabric Softeners leave your clothes with a lasting freshness and fragrance.</li>
                    <li>Eliminates static cling and makes ironing of all kinds of clothes easier.</li>
                    <li>Can be used during rinse wash cycle in washing machines and also during hand wash.</li>
                    <li>Available in two variants, namely Morning Dew and Spring Fresh.</li>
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
                            <option value="18*270ml">18 * 270 ml</option>
                            <option value="12*500ml">12 * 500 ml</option>
                            <option value="24*500ml">24 * 500 ml</option>
                            <option value="12*1ltr">12 * 1 ltr</option>
                            <option value="8*1.75ltrs">8 * 1.75 ltrs</option>
                            <option value="6*2ltrs">6 * 2 ltrs</option>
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
                <img className="baharImg3" src="/fabric-images/gentilImage.png" alt="Gentil Fabric Softener Promo" />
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

export default Gentil
