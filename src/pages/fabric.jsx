import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './fabric.css'

const Fabric = () => {
  const defaultBanner = {
    src: '/fabric-images/fabricImg1.png',
    alt: 'Bahar Fabric Care Unmatched Brightness',
  }

  const [heroImg, setHeroImg] = useState(defaultBanner)

  return (
    <div className="page-fabric">
      {/* HEADER / NAVBAR */}
      <div id="header">
        <div className="header-container">
          <div className="header-left">
            <img className="logo" src="/about-images/NDC-logo-Eng 1.png" alt="NDC Logo" />
            <div className="breadcrumb">
              <Link to="/">Home</Link> <span>&gt;</span>
              <Link to="/fabric">Our Business</Link> <span>&gt;</span>
              <span className="current">Fabric Care</span>
            </div>
          </div>

          <div className="header-right">
            <div className="nevbar">
              <Link to="/">Home</Link>
              <Link to="/about">Our Story</Link>
              <Link to="/fabric" className="active dropdown-link">Our Business <span className="arrow"><img src="/fabric-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></Link>
              <Link to="/invester">Investors</Link>
              <Link to="/careers">Careers</Link>
              <div className="media-dropdown-wrapper">
                <Link to="/news" className="dropdown-link">Media <span className="arrow"><img src="/fabric-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></Link>
                <div className="media-dropdown-menu">
                  <Link to="/news" className="media-dropdown-item">News & Updates</Link>
                  <Link to="/blog" className="media-dropdown-item">Blogs</Link>
                  <Link to="/detail" className="media-dropdown-item">Detail</Link>
                </div>
              </div>
              <Link to="/contact" className="btn-contact">Contact Us</Link>
                    <Link to="/cart" className="cart-link" title="Shopping Cart" aria-label="Shopping Cart"><img src="/fabric-images/cart.png" alt="Shopping Cart" className="cart-icon" /><span className="cart-count-badge">0</span></Link>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div id="content">
        {/* BOX 1: HERO BANNER, CATEGORY BAR & SEARCH BAR */}
        <div className="box1">
          <div className="fabric-img-wrap">
            <img 
              className="fabricImg1" 
              src={heroImg.src} 
              alt={heroImg.alt} 
            />
          </div>

          <div className="filter-search-row">
            {/* Category Bar */}
            <div className="category-bar">
              <span className="category-label">Categories</span>
              <div className="category-select-wrap">
                <select className="category-select" name="category" defaultValue="fabric-care">
                  <option value="fabric-care">Fabric Care</option>
                  <option value="dishwashing">Dishwashing</option>
                  <option value="home-care">Home Care</option>
                  <option value="personal-care">Personal Care</option>
                  <option value="industrial">Industrial</option>
                </select>
                <span className="category-arrow">
                  <img src="/fabric-images/dropdown.png" alt="Dropdown" />
                </span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="search-bar">
              <input type="text" className="search-input" placeholder="Search" />
              <span className="search-icon">
                <img src="/fabric-images/search.png" alt="Search" />
              </span>
            </div>
          </div>
        </div>

        {/* BOX 2: FIRST ROW OF PRODUCT CARTS */}
        <div className="box2">
          <div className="fabric-cards-row">
            {/* Cart 1: Bahar Detergent */}
            <Link 
              to="/bahar" 
              className="fabric-card kart cart kart1"
              style={{ textDecoration: 'none', color: 'inherit' }}
              onMouseEnter={() => setHeroImg({ src: '/fabric-images/fabricImg1.png', alt: 'Bahar Detergent' })}
              onMouseLeave={() => setHeroImg(defaultBanner)}
            >
              <div className="fabric-card-img-wrap">
                <img className="fabric-card-img fabricImg2" src="/fabric-images/fabricImg2.png" alt="Bahar Detergent" />
              </div>
              <div className="fabric-card-info">
                <h3 className="product-title">Bahar Detergent</h3>
                <button type="button" className="btn-card-add" aria-label="Add Bahar Detergent">+</button>
              </div>
            </Link>

            {/* Cart 2: Bahar Advanced Matic Gel */}
            <Link 
              to="/baharGel" 
              className="fabric-card kart cart kart2"
              style={{ textDecoration: 'none', color: 'inherit' }}
              onMouseEnter={() => setHeroImg({ src: '/baharGel-images/baharGelPageImg.png', alt: 'Bahar Advanced Matic Gel' })}
              onMouseLeave={() => setHeroImg(defaultBanner)}
            >
              <div className="fabric-card-img-wrap">
                <img className="fabric-card-img fabricImg3" src="/fabric-images/fabricImg3.png" alt="Bahar Advanced Matic Gel" />
              </div>
              <div className="fabric-card-info">
                <h3 className="product-title">Bahar Advanced Matic Gel</h3>
                <button type="button" className="btn-card-add" aria-label="Add Bahar Advanced Matic Gel">+</button>
              </div>
            </Link>

            {/* Cart 3: New No.1 Action */}
            <Link 
              to="/no1" 
              className="fabric-card kart cart kart3"
              style={{ textDecoration: 'none', color: 'inherit' }}
              onMouseEnter={() => setHeroImg({ src: '/no1-images/no1PageImage.png', alt: 'New No.1 Action' })}
              onMouseLeave={() => setHeroImg(defaultBanner)}
            >
              <div className="fabric-card-img-wrap">
                <img className="fabric-card-img fabricImg4" src="/fabric-images/fabricImg4.png" alt="New No.1 Action" />
              </div>
              <div className="fabric-card-info">
                <h3 className="product-title">New No.1 Action</h3>
                <button type="button" className="btn-card-add" aria-label="Add New No.1 Action">+</button>
              </div>
            </Link>
          </div>
        </div>

        {/* BOX 3: SECOND ROW OF PRODUCT CARTS */}
        <div className="box3">
          <div className="fabric-cards-row">
            {/* Cart 4: New Site Detergent Powder */}
            <Link 
              to="/site" 
              className="fabric-card kart cart kart4"
              style={{ textDecoration: 'none', color: 'inherit' }}
              onMouseEnter={() => setHeroImg({ src: '/site-images/sitePageImage.png', alt: 'New Site Detergent Powder' })}
              onMouseLeave={() => setHeroImg(defaultBanner)}
            >
              <div className="fabric-card-img-wrap">
                <img className="fabric-card-img fabricImg5" src="/fabric-images/fabricImg5.png" alt="New Site Detergent Powder" />
              </div>
              <div className="fabric-card-info">
                <h3 className="product-title">New Site Detergent Powder</h3>
                <button type="button" className="btn-card-add" aria-label="Add New Site Detergent Powder">+</button>
              </div>
            </Link>

            {/* Cart 5: Ayam Detergent */}
            <Link 
              to="/ayam" 
              className="fabric-card kart cart kart5"
              style={{ textDecoration: 'none', color: 'inherit' }}
              onMouseEnter={() => setHeroImg({ src: '/ayam_images/ayamPageImage.png', alt: 'Ayam Detergent' })}
              onMouseLeave={() => setHeroImg(defaultBanner)}
            >
              <div className="fabric-card-img-wrap">
                <img className="fabric-card-img fabricImg6" src="/fabric-images/fabricImg6.png" alt="Ayam Detergent" />
              </div>
              <div className="fabric-card-info">
                <h3 className="product-title">Ayam Detergent</h3>
                <button type="button" className="btn-card-add" aria-label="Add Ayam Detergent">+</button>
              </div>
            </Link>

            {/* Cart 6: Bahar Bleach */}
            <Link 
              to="/bleach" 
              className="fabric-card kart cart kart6"
              style={{ textDecoration: 'none', color: 'inherit' }}
              onMouseEnter={() => setHeroImg({ src: '/bleach-images/bleachPageImage.png', alt: 'Bahar Bleach' })}
              onMouseLeave={() => setHeroImg(defaultBanner)}
            >
              <div className="fabric-card-img-wrap">
                <img className="fabric-card-img fabricImg7" src="/fabric-images/fabricImg7.png" alt="Bahar Bleach" />
              </div>
              <div className="fabric-card-info">
                <h3 className="product-title">Bahar Bleach</h3>
                <button type="button" className="btn-card-add" aria-label="Add Bahar Bleach">+</button>
              </div>
            </Link>
          </div>
        </div>

        {/* BOX 4: THIRD ROW OF PRODUCT CARTS */}
        <div className="box4">
          <div className="fabric-cards-row">
            {/* Cart 7: Bahar Abaya */}
            <Link 
              to="/abaya" 
              className="fabric-card kart cart kart7"
              style={{ textDecoration: 'none', color: 'inherit' }}
              onMouseEnter={() => setHeroImg({ src: '/abaya-images/abayaPageImage.png', alt: 'Bahar Abaya' })}
              onMouseLeave={() => setHeroImg(defaultBanner)}
            >
              <div className="fabric-card-img-wrap">
                <img className="fabric-card-img fabricImg8" src="/fabric-images/fabricImg8.png" alt="Bahar Abaya" />
              </div>
              <div className="fabric-card-info">
                <h3 className="product-title">Bahar Abaya</h3>
                <button type="button" className="btn-card-add" aria-label="Add Bahar Abaya">+</button>
              </div>
            </Link>

            {/* Cart 8: Bahar Fabric Softener */}
            <Link 
              to="/softener" 
              className="fabric-card kart cart kart8"
              style={{ textDecoration: 'none', color: 'inherit' }}
              onMouseEnter={() => setHeroImg({ src: '/softener-images/softenerPageImage.png', alt: 'Bahar Fabric Softener' })}
              onMouseLeave={() => setHeroImg(defaultBanner)}
            >
              <div className="fabric-card-img-wrap">
                <img className="fabric-card-img fabricImg9" src="/fabric-images/fabricImg9.png" alt="Bahar Fabric Softener" />
              </div>
              <div className="fabric-card-info">
                <h3 className="product-title">Bahar Fabric Softener</h3>
                <button type="button" className="btn-card-add" aria-label="Add Bahar Fabric Softener">+</button>
              </div>
            </Link>

            {/* Cart 9: Gentil Fabric Softener */}
            <Link 
              to="/gentil" 
              className="fabric-card kart cart kart9"
              style={{ textDecoration: 'none', color: 'inherit' }}
              onMouseEnter={() => setHeroImg({ src: '/gentil-images/gentilPageImage.png', alt: 'Gentil Fabric Softener' })}
              onMouseLeave={() => setHeroImg(defaultBanner)}
            >
              <div className="fabric-card-img-wrap">
                <img className="fabric-card-img fabricImg10" src="/fabric-images/fabricImg10.png" alt="Gentil Fabric Softener" />
              </div>
              <div className="fabric-card-info">
                <h3 className="product-title">Gentil Fabric Softener</h3>
                <button type="button" className="btn-card-add" aria-label="Add Gentil Fabric Softener">+</button>
              </div>
            </Link>
          </div>
        </div>

        {/* BOX 5: FOURTH ROW OF PRODUCT CARTS */}
        <div className="box4 box5" style={{ marginTop: '36px' }}>
          <div className="fabric-cards-row">
            {/* Cart 10: Bahar Detergent Fresh Flowers Automatic */}
            <Link 
              to="/automatic" 
              className="fabric-card kart cart kart10"
              style={{ textDecoration: 'none', color: 'inherit' }}
              onMouseEnter={() => setHeroImg({ src: '/automatic-image/baharImg4.png', alt: 'Bahar Detergent Fresh Flowers Automatic' })}
              onMouseLeave={() => setHeroImg(defaultBanner)}
            >
              <div className="fabric-card-img-wrap">
                <img className="fabric-card-img baharImg5" src="/automatic-image/baharImg5.png" alt="Bahar Detergent Fresh Flowers Automatic" />
              </div>
              <div className="fabric-card-info">
                <h3 className="product-title">Bahar Detergent Fresh Flowers Automatic</h3>
                <button type="button" className="btn-card-add" aria-label="Add Bahar Detergent Fresh Flowers Automatic">+</button>
              </div>
            </Link>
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
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">Our Story</Link></li>
              <li><Link to="/fabric">Our Business</Link></li>
              <li><a href="#">Consumer Care</a></li>
              <li><a href="#">Aqua Petro Chemicals</a></li>
              <li><Link to="/invester">Investors</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/news">Media</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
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

export default Fabric
