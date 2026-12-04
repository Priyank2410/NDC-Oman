import React, { useState } from 'react'
import './no1.css'

const packagingSpecs = {
  '48*120gms': {
    dimensions: '417 * 222 * 297',
    fcl20: '1120',
    fcl40: '2610'
  },
  '60*120gms': {
    dimensions: '375 * 315 * 295',
    fcl20: '840',
    fcl40: '2076'
  },
  '72*120gms': {
    dimensions: '412 * 327 * 297',
    fcl20: '784',
    fcl40: '1830'
  },
  '24*320gms': {
    dimensions: '300 * 245 * 410',
    fcl20: '900',
    fcl40: '2214'
  },
  '12*625gms': {
    dimensions: '367 * 357 * 250',
    fcl20: '935',
    fcl40: '2112'
  },
  '8*1.35Kgs': {
    dimensions: '517 * 292 * 307',
    fcl20: '616',
    fcl40: '1472'
  },
  '4*2.7Kgs': {
    dimensions: '412 * 267 * 347',
    fcl20: '784',
    fcl40: '1825'
  },
  '4*3KgsPolybag': {
    dimensions: '517 * 337 * 277',
    fcl20: '616',
    fcl40: '1450'
  },
  '4*4Kgs': {
    dimensions: '452 * 287 * 365',
    fcl20: '624',
    fcl40: '1512'
  },
  '2*6KgsPolybag': {
    dimensions: '372 * 312 * 372',
    fcl20: '630',
    fcl40: '1568'
  },
  '1*10KgsBag': {
    dimensions: '686 * 368 * 115',
    fcl20: '1500',
    fcl40: '2800'
  },
  '1*15KgsBag': {
    dimensions: '762 * 432 * 127',
    fcl20: '1040',
    fcl40: '1850'
  },
  '1*20KgsBag': {
    dimensions: '940 * 407 * 150',
    fcl20: '625',
    fcl40: '1250'
  },
  '1*25KgsBag': {
    dimensions: '940 * 407 * 203',
    fcl20: '575',
    fcl40: '1100'
  },
  '12*500gmsPouch': {
    dimensions: '375 * 255 * 225',
    fcl20: '1750',
    fcl40: '3800'
  },
  '12*1kgPouch': {
    dimensions: '470 * 340 * 265',
    fcl20: '700',
    fcl40: '1832'
  }
}

const No1 = () => {
  const [selectedPack, setSelectedPack] = useState('48*120gms')
  return (
    <div className="page-no1 page-bahar">
        {/* HEADER / NAVBAR */}
    <div id="header">
        <div className="header-container">
            <div className="header-left">
                <img className="logo" src="/about-images/NDC-logo-Eng 1.png" alt="NDC Logo" />
                <div className="breadcrumb">
                    <a href="/">Home</a> <span>&gt;</span>
                    <a href="/fabric">Our Business</a> <span>&gt;</span>
                    <span className="current">New No.1 Action</span>
                </div>
            </div>

            <div className="header-right">
                <div className="nevbar">
                    <a href="/">Home</a>
                    <a href="/about">Our Story</a>
                    <a href="/fabric" className="active dropdown-link">Our Business <span className="arrow"><img src="/no1-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                    <a href="/invester">Investors</a>
                    <a href="/careers">Careers</a>
                    <div className="media-dropdown-wrapper">
                        <a href="/news" className="dropdown-link">Media <span className="arrow"><img src="/no1-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                        <div className="media-dropdown-menu">
                            <a href="/news" className="media-dropdown-item">News & Updates</a>
                            <a href="/blog" className="media-dropdown-item">Blogs</a>
                            <a href="/detail" className="media-dropdown-item">Detail</a>
                        </div>
                    </div>
                    <a href="/contact" className="btn-contact">Contact Us</a>
                    <a href="/cart" className="cart-link" title="Shopping Cart" aria-label="Shopping Cart"><img src="/no1-images/cart.png" alt="Shopping Cart" className="cart-icon" /><span className="cart-count-badge">0</span></a>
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
                src="/no1-images/no1PageImage.png" 
                onError={(e) => { e.currentTarget.src = '/fabric-images/no1Image.png'; }} 
                alt="New No.1 Action Background" 
            />
            
            <div className="box1-content">
                <h1 className="head1" dangerouslySetInnerHTML={{ __html: 'New No.1 Action<br />Detergent Powder' }} />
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
                    src="/no1-images/no1RBG.png" 
                    onError={(e) => { e.currentTarget.src = '/fabric-images/fabricImg4.png'; }} 
                    alt="New No.1 Action Packshot" 
                />
            </div>

            <div className="box2-content">
                <div className="category-info">
                    <span className="cat-label">Categories</span>
                    <span className="cat-name">Powder Detergent / Triple Action</span>
                </div>

                <h2 className="head2">No.1 Detergent</h2>

                <p className="pera1">No.1 is another leading detergent from NDC that is ideal for hand wash and top loading washing machines.</p>

                <ul className="features-list">
                    <li>Unique formulation that gives superior cleaning power at a very economical price.</li>
                    <li>An established favorite in Arab households for reliable everyday washing.</li>
                    <li>Gentle on fabrics and tough on grease and dirt.</li>
                    <li>Ideal for both hand wash and top loading washing machines.</li>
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
                            <option value="48*120gms">48 * 120 gms</option>
                            <option value="60*120gms">60 * 120 gms</option>
                            <option value="72*120gms">72 * 120 gms</option>
                            <option value="24*320gms">24 * 320 gms</option>
                            <option value="12*625gms">12 * 625 gms</option>
                            <option value="8*1.35Kgs">8 * 1.35 Kgs</option>
                            <option value="4*2.7Kgs">4 * 2.7 Kgs</option>
                            <option value="4*3KgsPolybag">4 * 3 Kgs Polybag</option>
                            <option value="4*4Kgs">4 * 4 Kgs</option>
                            <option value="2*6KgsPolybag">2 * 6 Kgs Polybag</option>
                            <option value="1*10KgsBag">1 * 10 Kgs Bag</option>
                            <option value="1*15KgsBag">1 * 15 Kgs Bag</option>
                            <option value="1*20KgsBag">1 * 20 Kgs Bag</option>
                            <option value="1*25KgsBag">1 * 25 Kgs Bag</option>
                            <option value="12*500gmsPouch">12 * 500 gms Pouch</option>
                            <option value="12*1kgPouch">12 * 1 kg Pouch</option>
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
                <img className="baharImg3" src="/fabric-images/no1Image.png" alt="New No.1 Action Promo" />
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

export default No1
