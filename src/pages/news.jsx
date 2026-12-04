import React from 'react'
import { Link } from 'react-router-dom'
import './news.css'

const News = () => {
  return (
    <div className="page-news">
      {/* HEADER / NAVBAR */}
      <div id="header">
        <div className="header-container">
          <div className="header-left">
            <Link to="/">
              <img className="logo" src="/about-images/NDC-logo-Eng 1.png" alt="NDC Logo" />
            </Link>
            <div className="breadcrumb">
              <Link to="/">Home</Link> <span>&gt;</span> <Link to="/blog">Media</Link> <span>&gt;</span> <span className="current">News &amp; Details</span>
            </div>
          </div>

          <div className="header-right">
            <div className="nevbar">
              <Link to="/">Home</Link>
              <Link to="/about">Our Story</Link>
              <Link to="/fabric" className="dropdown-link">Our Business <span className="arrow"><img src="/news_images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></Link>
              <Link to="/invester">Investors</Link>
              <Link to="/careers">Careers</Link>
              <div className="media-dropdown-wrapper">
                <Link to="/news" className="active dropdown-link">
                  Media <span className="arrow"><img src="/news_images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span>
                </Link>
                <div className="media-dropdown-menu">
                  <Link to="/news" className="media-dropdown-item">News &amp; Updates</Link>
                  <Link to="/blog" className="media-dropdown-item">Blogs</Link>
                  <Link to="/detail" className="media-dropdown-item">Detail</Link>
                </div>
              </div>
              <Link to="/contact" className="btn-contact">Contact Us</Link>
                    <Link to="/cart" className="cart-link" title="Shopping Cart" aria-label="Shopping Cart"><img src="/news_images/cart.png" alt="Shopping Cart" className="cart-icon" /><span className="cart-count-badge">0</span></Link>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div id="content">
        {/* BOX 1: NEWS HERO & FIRST ROW OF CARDS */}
        <div className="box1">
          <div className="box1-top">
            <div className="head1-wrap">
              <h1 className="head1">What we've been up to lately.</h1>
            </div>

            <div className="box1-sub-row">
              <p className="subhead1">Catch up on recent updates, announcements, and stories from the NDC family.</p>

              <div className="filters-wrap">
                <div className="filter-item">
                  <span className="filter-label">Month</span>
                  <div className="filter-box">
                    <span className="filter-val">August</span>
                    <span className="filter-arrow"><img src="/fabric-images/dropdown.png" alt="Dropdown" /></span>
                  </div>
                </div>
                <div className="filter-item">
                  <span className="filter-label">Year</span>
                  <div className="filter-box">
                    <span className="filter-val">2023</span>
                    <span className="filter-arrow"><img src="/fabric-images/dropdown.png" alt="Dropdown" /></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* NEWS CARDS ROW 1 */}
          <div className="news-cards-row">
            {/* Card 1 */}
            <div className="news-card kart cart kart1">
              <div className="news-img-wrap">
                <img className="newsImg newsImg1" src="/news_images/newsImg1.png" alt="Bahar continues to set new standards for excellence; wins 'Top Omani Brand' award" />
              </div>
              <div className="news-card-content">
                <span className="news-date">APRIL 05, 2023</span>
                <h2 className="news-title">Bahar continues to set new standards for excellence; wins 'Top Omani Brand' award</h2>
                <Link to="/detail" className="news-arrow">&rarr;</Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="news-card kart cart kart2">
              <div className="news-img-wrap">
                <img className="newsImg newsImg2" src="/news_images/newsImg2.png" alt="Bahar has been selected as the Most Trusted Cleaning Brand in Oman, yet again in 2021" />
              </div>
              <div className="news-card-content">
                <span className="news-date">APRIL 05, 2023</span>
                <h2 className="news-title">Bahar has been selected as the Most Trusted Cleaning Brand in Oman, yet again in 2021</h2>
                <Link to="/detail" className="news-arrow">&rarr;</Link>
              </div>
            </div>

            {/* Card 3 */}
            <div className="news-card kart cart kart3">
              <div className="news-img-wrap">
                <img className="newsImg newsImg3" src="/news_images/newsImg3.png" alt="Bahar announces winners of the 1st raffle draw of the 40th anniversary promotion." />
              </div>
              <div className="news-card-content">
                <span className="news-date">APRIL 05, 2023</span>
                <h2 className="news-title">Bahar announces winners of the 1st raffle draw of the 40th anniversary promotion.</h2>
                <Link to="/detail" className="news-arrow">&rarr;</Link>
              </div>
            </div>
          </div>
        </div>

        {/* BOX 2: SECOND ROW OF CARDS */}
        <div className="box2">
          <div className="news-cards-row">
            {/* Card 4 */}
            <div className="news-card kart cart kart4">
              <div className="news-img-wrap">
                <img className="newsImg newsImg4" src="/news_images/newsImg4.png" alt="Bahar continues to set new standards for excellence; wins 'Top Omani Brand' award" />
              </div>
              <div className="news-card-content">
                <span className="news-date">APRIL 05, 2023</span>
                <h2 className="news-title">Bahar continues to set new standards for excellence; wins 'Top Omani Brand' award</h2>
                <Link to="/detail" className="news-arrow">&rarr;</Link>
              </div>
            </div>

            {/* Card 5 */}
            <div className="news-card kart cart kart5">
              <div className="news-img-wrap">
                <img className="newsImg newsImg5" src="/news_images/newsImg5.png" alt="Bahar wins Oman's Most Trusted Brand award for the second time" />
              </div>
              <div className="news-card-content">
                <span className="news-date">APRIL 05, 2023</span>
                <h2 className="news-title">Bahar wins Oman's Most Trusted Brand award for the second time</h2>
                <Link to="/detail" className="news-arrow">&rarr;</Link>
              </div>
            </div>

            {/* Card 6 */}
            <div className="news-card kart cart kart6">
              <div className="news-img-wrap">
                <img className="newsImg newsImg6" src="/news_images/newsImg6.png" alt="Bahar continues to set new standards for excellence; wins 'Top Omani Brand' award" />
              </div>
              <div className="news-card-content">
                <span className="news-date">APRIL 05, 2023</span>
                <h2 className="news-title">Bahar continues to set new standards for excellence; wins 'Top Omani Brand' award</h2>
                <Link to="/detail" className="news-arrow">&rarr;</Link>
              </div>
            </div>
          </div>
        </div>

        {/* BOX 3: THIRD ROW OF CARDS */}
        <div className="box3">
          <div className="news-cards-row">
            {/* Card 7 */}
            <div className="news-card kart cart kart7">
              <div className="news-img-wrap">
                <img className="newsImg newsImg7" src="/news_images/newsImg7.png" alt="National Detergent Company receives 'Saudi Quality Mark' certification" />
              </div>
              <div className="news-card-content">
                <span className="news-date">APRIL 05, 2023</span>
                <h2 className="news-title">National Detergent Company receives 'Saudi Quality Mark' certification</h2>
                <Link to="/detail" className="news-arrow">&rarr;</Link>
              </div>
            </div>

            {/* Card 8 */}
            <div className="news-card kart cart kart8">
              <div className="news-img-wrap">
                <img className="newsImg newsImg8" src="/news_images/newsImg8.png" alt="National Detergent Company holds beach cleanup drive in Sohar" />
              </div>
              <div className="news-card-content">
                <span className="news-date">APRIL 05, 2023</span>
                <h2 className="news-title">National Detergent Company holds beach cleanup drive in Sohar</h2>
                <Link to="/detail" className="news-arrow">&rarr;</Link>
              </div>
            </div>

            {/* Card 9 */}
            <div className="news-card kart cart kart9">
              <div className="news-img-wrap">
                <img className="newsImg newsImg9" src="/news_images/newsImg9.png" alt="NDC hosts prize distribution ceremony of 'Clean Home with Bahar' promotion" />
              </div>
              <div className="news-card-content">
                <span className="news-date">APRIL 05, 2023</span>
                <h2 className="news-title">NDC hosts prize distribution ceremony of 'Clean Home with Bahar' promotion</h2>
                <Link to="/detail" className="news-arrow">&rarr;</Link>
              </div>
            </div>
          </div>
        </div>

        {/* SHOW MORE BUTTON */}
        <div className="show-more-wrap">
          <button type="button" className="btn-show-more">
            <span>Show more</span>
            <span className="corner-triangle"></span>
          </button>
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
              <li><Link to="/blog">Media</Link></li>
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

export default News
