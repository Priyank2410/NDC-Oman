import React from 'react'
import './invester.css'

const invester = () => {
  return (
    <div className="page-invester">
        {/* HEADER / NAVBAR */}
    <div id="header">
        <div className="header-container">
            <div className="header-left">
                <img className="logo" src="/about-images/NDC-logo-Eng 1.png" alt="NDC Logo" />
                <div className="breadcrumb">
                    <a href="/">Home</a> <span>&gt;</span> <span className="current">Investors</span>
                </div>
            </div>

            <div className="header-right">
                <div className="nevbar">
                    <a href="/">Home</a>
                    <a href="/about">Our Story</a>
                    <a href="/fabric" className="dropdown-link">Our Business <span className="arrow"><img src="/invester-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                    <a href="/invester" className="active">Investors</a>
                    <a href="/careers">Careers</a>
                    <div className="media-dropdown-wrapper">
                        <a href="/news" className="dropdown-link">Media <span className="arrow"><img src="/invester-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                        <div className="media-dropdown-menu">
                            <a href="/news" className="media-dropdown-item">News & Updates</a>
                            <a href="/blog" className="media-dropdown-item">Blogs</a>
                            <a href="/detail" className="media-dropdown-item">Detail</a>
                        </div>
                    </div>
                    <a href="/contact" className="btn-contact">Contact Us</a>
                    <a href="/cart" className="cart-link" title="Shopping Cart" aria-label="Shopping Cart"><img src="/invester-images/cart.png" alt="Shopping Cart" className="cart-icon" /><span className="cart-count-badge">0</span></a>
                </div>
            </div>
            
        </div>
    </div>

    {/* MAIN CONTENT */}
    <div id="content">
        {/* BOX 1: INVESTOR HERO SECTION */}
        <div className="box1">
            <div className="box1-left">
                <h1 className="head1">Find all the<br />investor info<br />you're looking for,<br />right here</h1>
                <p className="pera1">The Annual Reports are available for download.<br />These reports are also published on Muscat Stock Exchange <a href="#" className="invest-link">website</a>.</p>
            </div>

            <div className="box1-right">
                <img className="investersImg investersImg1" src="/invester-images/investerImg1.png" alt="Omani Investor holding tablet" />
            </div>
        </div>

        {/* BOX 2: ANNUAL REPORTS (BLUE BOX) */}
        <div className="box2">
            <div className="report-header">
                <h2 className="head2">Annual Reports</h2>
                <div className="filter-dropdown">
                    <span className="filter-val">2023-2024</span>
                    <span className="arrow"><img src="/invester-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span>
                </div>
            </div>

            <div className="report-list">
                <div className="report-item">
                    <span className="report-name">Annual Report 2024</span>
                    <a href="#" className="btn-download">DOWNLOAD <span className="download-arrow">&darr;</span></a>
                </div>
                <div className="report-item">
                    <span className="report-name">Annual Report 2023</span>
                    <a href="#" className="btn-download">DOWNLOAD <span className="download-arrow">&darr;</span></a>
                </div>
            </div>
        </div>

        {/* BOX 3: QUARTERLY REPORTS (PURPLE CARTS) */}
        <div className="box3">
            <div className="report-header">
                <h2 className="head3">Quarterly Reports</h2>
                <div className="filter-dropdown">
                    <span className="filter-val">2025</span>
                    <span className="arrow"><img src="/invester-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span>
                </div>
            </div>

            <div className="quarterly-cards-row">
                {/* Purple Cart 1 */}
                <div className="kart purple-kart kart1">
                    <svg className="kart-icon" viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="rgb(40, 56, 145)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M3 14l5-5 4 4 7-7m0 0h-5m5 0v5"/>
                        <rect x="4" y="15" width="2" height="5" fill="rgb(40, 56, 145)" stroke="none"/>
                        <rect x="9.5" y="11" width="2" height="9" fill="rgb(40, 56, 145)" stroke="none"/>
                        <rect x="15" y="13" width="2" height="7" fill="rgb(40, 56, 145)" stroke="none"/>
                    </svg>
                    <div className="kart-info">
                        <h4 className="kart-title">NDC Financial Statements Q1</h4>
                        <a href="#" className="btn-download">DOWNLOAD <span className="download-arrow">&darr;</span></a>
                    </div>
                </div>

                {/* Purple Cart 2 */}
                <div className="kart purple-kart kart2">
                    <svg className="kart-icon" viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="rgb(40, 56, 145)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M3 14l5-5 4 4 7-7m0 0h-5m5 0v5"/>
                        <rect x="4" y="15" width="2" height="5" fill="rgb(40, 56, 145)" stroke="none"/>
                        <rect x="9.5" y="11" width="2" height="9" fill="rgb(40, 56, 145)" stroke="none"/>
                        <rect x="15" y="13" width="2" height="7" fill="rgb(40, 56, 145)" stroke="none"/>
                    </svg>
                    <div className="kart-info">
                        <h4 className="kart-title">NDC Financial Statements Q2</h4>
                        <a href="#" className="btn-download">DOWNLOAD <span className="download-arrow">&darr;</span></a>
                    </div>
                </div>

                {/* Purple Cart 3 */}
                <div className="kart purple-kart kart3">
                    <svg className="kart-icon" viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="rgb(40, 56, 145)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M3 14l5-5 4 4 7-7m0 0h-5m5 0v5"/>
                        <rect x="4" y="15" width="2" height="5" fill="rgb(40, 56, 145)" stroke="none"/>
                        <rect x="9.5" y="11" width="2" height="9" fill="rgb(40, 56, 145)" stroke="none"/>
                        <rect x="15" y="13" width="2" height="7" fill="rgb(40, 56, 145)" stroke="none"/>
                    </svg>
                    <div className="kart-info">
                        <h4 className="kart-title">NDC Financial Statements Q3</h4>
                        <a href="#" className="btn-download">DOWNLOAD <span className="download-arrow">&darr;</span></a>
                    </div>
                </div>
            </div>
        </div>

        {/* BOX 4: REPORTS WITH NAV & THUMBNAILS (BLUE CONTAINER) */}
        <div className="box4">
            <div className="report-header">
                <h2 className="head4">Reports</h2>
                <div className="filter-dropdown">
                    <span className="filter-val">2023-2024</span>
                    <span className="arrow"><img src="/invester-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span>
                </div>
            </div>

            <div className="box4-content">
                {/* Left Column: Reports Navigation */}
                <div className="reports-nav">
                    <div className="nav-item">Corporate Governance</div>
                    <div className="nav-item">Shareholding pattern</div>
                    <div className="nav-item active">
                        <span className="nav-text">Sustainability Reports</span>
                        <span className="nav-arrow-circle">&#8599;</span>
                    </div>
                    <div className="nav-item">Latest General meeting</div>
                    <div className="nav-item">Code of Conduct</div>
                </div>

                {/* Right Column: Reports Thumbnails & Downloads */}
                <div className="reports-downloads">
                    {/* Report Item 1 */}
                    <div className="download-card">
                        <img className="investerImg investerImg2" src="/invester-images/investerImg2.png" alt="Sustainability Report 2023-24" />
                        <div className="download-info">
                            <h4 className="download-title">Sustainability Report 2023-24</h4>
                            <a href="#" className="btn-download">DOWNLOAD <span className="download-arrow">&darr;</span></a>
                        </div>
                    </div>

                    {/* Report Item 2 */}
                    <div className="download-card">
                        <img className="investerImg investerImg3" src="/invester-images/investerImg3.png" alt="Sustainability Report 2023-24" />
                        <div className="download-info">
                            <h4 className="download-title">Sustainability Report 2023-24</h4>
                            <a href="#" className="btn-download">DOWNLOAD <span className="download-arrow">&darr;</span></a>
                        </div>
                    </div>

                    {/* Report Item 3 */}
                    <div className="download-card">
                        <img className="investerImg investerImg4" src="/invester-images/investerImg4.png" alt="Sustainability Report 2023-24" />
                        <div className="download-info">
                            <h4 className="download-title">Sustainability Report 2023-24</h4>
                            <a href="#" className="btn-download">DOWNLOAD <span className="download-arrow">&darr;</span></a>
                        </div>
                    </div>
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
                    <li><a href="/">Home</a></li>
                    <li><a href="/about">Our Story</a></li>
                    <li><a href="/blog">Our Business</a></li>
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

export default invester