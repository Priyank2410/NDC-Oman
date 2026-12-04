import React from 'react'
import './about.css'

const about = () => {
  return (
    <div className="page-about">
    {/* HEADER / NAVBAR */}
    <div id="header">
        <div className="header-container">
            <div className="header-left">
                <img className="logo" src="/about-images/NDC-logo-Eng 1.png" alt="NDC Logo" />
                <div className="breadcrumb">
                    <a href="/">Home</a> <span>&gt;</span> <span className="current">Our Story</span>
               </div>
            </div>

            <div className="header-right">
                <div className="nevbar">
                    <a href="/">Home</a>
                    <a href="/about" className="active">Our Story</a>
                    <a href="/fabric" className="dropdown-link">Our Business <span className="arrow"><img src="/about-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                    <a href="/invester">Investors</a>
                    <a href="/careers">Careers</a>
                    <div className="media-dropdown-wrapper">
                        <a href="/news" className="dropdown-link">Media <span className="arrow"><img src="/about-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                        <div className="media-dropdown-menu">
                            <a href="/news" className="media-dropdown-item">News & Updates</a>
                            <a href="/blog" className="media-dropdown-item">Blogs</a>
                            <a href="/detail" className="media-dropdown-item">Detail</a>
                        </div>
                    </div>
                    <a href="/contact" className="btn-contact">Contact Us</a>
                    <a href="/cart" className="cart-link" title="Shopping Cart" aria-label="Shopping Cart"><img src="/about-images/cart.png" alt="Shopping Cart" className="cart-icon" /><span className="cart-count-badge">0</span></a>
                </div>
            </div>
        </div>
    </div>

    {/* MAIN HERO CONTENT */}
    <div id="content">
        <div className="box1">
            <div className="head1-container">
                <h1 className="head1">The National<br />Detergent Company<br />is Committed to<br />the Pursuit of<br />Excellence</h1>
                <img className="badge-wrap" src="/about-images/logo-40 1.png" alt="" />
            </div>

            <div className="about-img-wrap">
                <img className="about1" src="/about-images/aboutImg1.png" alt="NDC Family in Desert" />
            </div>
        </div>

        {/* BOX 2: WHY TRUST NDC SECTION */}
        <div className="box2">
            <div className="about-img2-wrap">
                <img className="about2" src="/about-images/aboutImg2.png" alt="Why do so many trust NDC" />
            </div>
            <div className="box2-content">
                <h1 className="head2">Why do so many<br />brands, buyers, and shelves<br />trust NDC?</h1>
                <p className="pera1">Because we won't burst your bubble. We'll back it up with dependable formulations and
                    scale-ready production.</p>
                <p className="pera2">We keep it simple: make great products, make them well, and make sure they show up
                    where they're needed. With decades of experience and strong roots in Oman, and a deep understanding
                    of what homes really need, we're proud to be part of what makes life easier and comforting.</p>
            </div>
        </div>

        {/* BOX 3: MEET THE PEOPLE SECTION */}
        <div className="box3">
            <h1 className="head3">Meet the people<br />who make it all happen.</h1>
            <div className="team-cards-row">
                {/* Cart 1 */}
                <div className="cart cart1">
                    <h3 className="cart-name">Mr. Murali<br />Sundar</h3>
                    <p className="cart-role">Chief Executive Officer</p>
                </div>

                {/* Cart 2 */}
                <div className="cart cart2">
                    <h3 className="cart-name">Mr. Deepak<br />Jain</h3>
                    <p className="cart-role">Chief Financial Officer</p>
                </div>

                {/* Cart 3 */}
                <div className="cart cart3">
                    <h3 className="cart-name">Mr. Anish<br />Kumar</h3>
                    <p className="cart-role">Head of Sales &amp; Marketing</p>
                </div>

                {/* Cart 4 */}
                <div className="cart cart4">
                    <h3 className="cart-name">Mr. Nasser Mansoor<br />Al Rawahi</h3>
                    <p className="cart-role">GM - Admin and HR</p>
                </div>
            </div>
        </div>

        {/* BOX 4: UPPER CONTENT (THE TIMES WE WERE IN THE SPOTLIGHT) */}
        <div className="box4">
            <div className="box4-left">
                <h1 className="head4">The times we were<br />in the spotlight.</h1>
            </div>
            <div className="box4-right">
                <p className="pera1">We're not in it for the applause. But we won't pretend it doesn't feel good. Every recognition we've received reflects years of hard work, a focus on quality, and a promise to always do better.</p>
                <p className="pera2">We're proud to have led the way in developing products that meet the highest international standards, while staying true to our Omani roots. Over the years, we've received numerous honors for simply doing things the right way. Because at NDC, excellence isn't just a goal, it's a standard we live by.</p>
            </div>
        </div>

        {/* BOX 5: BOTTOM CARTS (MILESTONES) */}
        <div className="box5">
            <p className="head5">Here are a few milestones we're proud to share:</p>

            <div className="milestones-row">
                {/* Cart 1 */}
                <div className="cart milestone-cart cart1 active">
                    <div className="cart-top">
                        <span className="cart-year">2017, 2019</span>
                        <svg className="trophy-icon" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 4h-2V3a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1H5a3 3 0 0 0-3 3v1a5 5 0 0 0 4.6 4.98A6 6 0 0 0 11 15.9V18H9a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2h-2v-2.1a6 6 0 0 0 4.4-4.92A5 5 0 0 0 22 8V7a3 3 0 0 0-3-3zM5 8V7h2v3.82A3.003 3.003 0 0 1 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/>
                        </svg>
                    </div>
                    <p className="cart-text">Oman's Most Trusted Brand Award.</p>
                </div>

                {/* Cart 2 */}
                <div className="cart milestone-cart cart2">
                    <div className="cart-top">
                        <span className="cart-year">2011</span>
                        <svg className="trophy-icon" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 4h-2V3a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1H5a3 3 0 0 0-3 3v1a5 5 0 0 0 4.6 4.98A6 6 0 0 0 11 15.9V18H9a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2h-2v-2.1a6 6 0 0 0 4.4-4.92A5 5 0 0 0 22 8V7a3 3 0 0 0-3-3zM5 8V7h2v3.82A3.003 3.003 0 0 1 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/>
                        </svg>
                    </div>
                    <p className="cart-text">"The Greatest Brand in Oman" in the category in Observer Brand Survey.</p>
                </div>

                {/* Cart 3 */}
                <div className="cart milestone-cart cart3">
                    <div className="cart-top">
                        <span className="cart-year">2011</span>
                        <svg className="trophy-icon" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 4h-2V3a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1H5a3 3 0 0 0-3 3v1a5 5 0 0 0 4.6 4.98A6 6 0 0 0 11 15.9V18H9a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2h-2v-2.1a6 6 0 0 0 4.4-4.92A5 5 0 0 0 22 8V7a3 3 0 0 0-3-3zM5 8V7h2v3.82A3.003 3.003 0 0 1 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/>
                        </svg>
                    </div>
                    <p className="cart-text">Voted "Superbrand" in Oman for the second consecutive year.</p>
                </div>

                {/* Cart 4 */}
                <div className="cart milestone-cart cart4">
                    <div className="cart-top">
                        <span className="cart-year">2011</span>
                        <svg className="trophy-icon" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 4h-2V3a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1H5a3 3 0 0 0-3 3v1a5 5 0 0 0 4.6 4.98A6 6 0 0 0 11 15.9V18H9a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2h-2v-2.1a6 6 0 0 0 4.4-4.92A5 5 0 0 0 22 8V7a3 3 0 0 0-3-3zM5 8V7h2v3.82A3.003 3.003 0 0 1 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/>
                        </svg>
                    </div>
                    <p className="cart-text">His Majesty's Cup Award for the best 5 factories</p>
                </div>

                {/* Cart 5 */}
                <div className="cart milestone-cart cart5">
                    <div className="cart-top">
                        <span className="cart-year">2010</span>
                        <svg className="trophy-icon" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 4h-2V3a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1H5a3 3 0 0 0-3 3v1a5 5 0 0 0 4.6 4.98A6 6 0 0 0 11 15.9V18H9a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2h-2v-2.1a6 6 0 0 0 4.4-4.92A5 5 0 0 0 22 8V7a3 3 0 0 0-3-3zM5 8V7h2v3.82A3.003 3.003 0 0 1 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/>
                        </svg>
                    </div>
                    <p className="cart-text">"The Greatest Brand in Oman" in Observer Brand Survey.</p>
                </div>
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
                        <li><a href="">Home</a></li>
                        <li><a href="">Our Story</a></li>
                        <li><a href="">Our Business</a></li>
                        <li><a href="">Consumer Care</a></li>
                        <li><a href="">Aqua Petro Chemicals</a></li>
                        <li><a href="">Investors</a></li>
                        <li><a href="">Careers</a></li>
                        <li><a href="">Media</a></li>
                        <li><a href="">Contact Us</a></li>
                    </ul>
                </div>

                {/* Newsletter Sign-Up */}
                <div className="footer-newsletter-col">
                    <h4 className="footer-col-title">Newsletter Sign-Up</h4>
                    <form className="signup-form">
                        <input type="email" className="signup-input" placeholder="Email ID" />
                        <button type="submit" className="signup-btn">Subscribe</button>
                    </form>
                </div>

                {/* Follow us on */}
                <div className="footer-social-col">
                    <h4 className="footer-col-title">Follow us on</h4>
                    <div className="social-icons">
                        <a href="" className="social-icon">f</a>
                        <a href="" className="social-icon">ig</a>
                        <a href="" className="social-icon">in</a>
                        <a href="" className="social-icon">x</a>
                        <a href="" className="social-icon">&#9654;</a>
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

export default about