import React from 'react'
import './careers.css'

const careers = () => {
  return (
    <div className="page-careers">
        {/* HEADER / NAVBAR */}
    <div id="header">
        <div className="header-container">
            <div className="header-left">
                <img className="logo" src="/about-images/NDC-logo-Eng 1.png" alt="NDC Logo" />
                <div className="breadcrumb">
                    <a href="/">Home</a> <span>&gt;</span> <span className="current">Careers</span>
                </div>
            </div>

            <div className="header-right">
                <div className="nevbar">
                    <a href="/">Home</a>
                    <a href="/about">Our Story</a>
                    <a href="/fabric" className="dropdown-link">Our Business <span className="arrow"><img src="/careers-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                    <a href="/invester">Investors</a>
                    <a href="/careers" className="active">Careers</a>
                    <div className="media-dropdown-wrapper">
                        <a href="/news" className="dropdown-link">Media <span className="arrow"><img src="/careers-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                        <div className="media-dropdown-menu">
                            <a href="/news" className="media-dropdown-item">News & Updates</a>
                            <a href="/blog" className="media-dropdown-item">Blogs</a>
                            <a href="/detail" className="media-dropdown-item">Detail</a>
                        </div>
                    </div>
                    <a href="/contact" className="btn-contact">Contact Us</a>
                    <a href="/cart" className="cart-link" title="Shopping Cart" aria-label="Shopping Cart"><img src="/careers-images/cart.png" alt="Shopping Cart" className="cart-icon" /><span className="cart-count-badge">0</span></a>
                </div>
            </div>
        </div>
    </div>

    {/* MAIN CONTENT */}
    <div id="content">
        {/* BOX 1: CAREERS HERO SECTION */}
        <div className="box1">
            <h1 className="head1">What we do matters,<br />but how we do it defines us.</h1>

            <div className="careers-img-wrap">
                <img className="careersImg careersImg1" src="/careers-images/careersImg1.png" alt="What we do matters, but how we do it defines us" />
            </div>

            <div className="box1-content">
                {/* Left text content */}
                <div className="box1-left">
                    <p className="pera1">At NDC, we know a thing or two about clean starts. And we're proud to lead Oman's detergent industry while empowering local talent through Omanization.</p>
                    <p className="pera2">Here, growth isn't surface-level. Whether you're bubbling with new ideas or just getting started, we've got the tools, the team, and the training to help you shine.</p>
                    <p className="pera3">If you're ready to make an impact, explore our career opportunities &amp; join a team that's shaping the future.</p>
                </div>

                {/* Right support email card */}
                <div className="box1-right">
                    <div className="support-card">
                        <span className="support-label">Support email</span>
                        <a href="mailto:ndcoman@omantel.net.om" className="support-email">ndcoman@omantel.net.om</a>
                        <div className="follow-us-row">
                            <span className="follow-label">Follow Us</span>
                            <img className="linkedin-icon" src="/contact-images/linkedinLogo.png" onError={(e) => { e.currentTarget.src = '/careers-images/linkedinLogo.png'; }} alt="LinkedIn" />
                        </div>
                        <a href="https://www.linkedin.com/in/ndc-oman-2183431b1/" target="_blank" className="support-linkedin-url">https://www.linkedin.com/in/ndc-oman-2183431b1/</a>
                    </div>
                </div>
            </div>
        </div>

        {/* BOX 2: LIFE AT NDC */}
        <div className="box2">
            <div className="box2-header">
                <h2 className="head2">Life At NDC,<br />We work, We grow, We thrive.</h2>
            </div>

            <div className="life-grid">
                {/* Card 1: Brand Focus */}
                <div className="life-card">
                    <img className="life-card-img careersImg2" src="/careers-images/careersImg2.png" alt="Brand Focus" />
                    <div className="life-card-content">
                        <h3 className="life-card-title">Brand Focus</h3>
                    </div>
                </div>

                {/* Card 2: Champion the Mission */}
                <div className="life-card">
                    <img className="life-card-img careersImg3" src="/careers-images/careersImg3.png" alt="Champion the Mission" />
                    <div className="life-card-content">
                        <h3 className="life-card-title">Champion the Mission</h3>
                    </div>
                </div>

                {/* Card 3: Work Life */}
                <div className="life-card">
                    <img className="life-card-img careersImg4" src="/careers-images/careersImg4.png" alt="Work Life" />
                    <div className="life-card-content">
                        <h3 className="life-card-title">Work Life</h3>
                    </div>
                </div>

                {/* Card 4: Be a Host */}
                <div className="life-card">
                    <img className="life-card-img careersImg5" src="/careers-images/careersImg5.png" alt="Be a Host" />
                    <div className="life-card-content">
                        <h3 className="life-card-title">Be a Host</h3>
                    </div>
                </div>

                {/* Card 5: Innovation */}
                <div className="life-card">
                    <img className="life-card-img careersImg6" src="/careers-images/careersImg6.png" alt="Innovation" />
                    <div className="life-card-content">
                        <h3 className="life-card-title">Innovation</h3>
                    </div>
                </div>

                {/* Card 6: New Possibilities */}
                <div className="life-card">
                    <img className="life-card-img careersImg7" src="/careers-images/careersImg7.png" alt="New Possibilities" />
                    <div className="life-card-content">
                        <h3 className="life-card-title">New Possibilities</h3>
                    </div>
                </div>
            </div>
        </div>

        {/* BOX 3:Explore our open positions */}
        <div className="box3">
            <div className="box3-header">
                <h2 className="head3">Explore our open positions and<br />start your journey with us.</h2>
            </div>

            <div className="jobs-container">
                {/* Position 1: Senior Product Analytics Manager */}
                <details className="job-card">
                    <summary className="job-summary">
                        <div className="job-title-col">
                            <h3 className="job-title">Senior Product Analytics Manager</h3>
                        </div>
                        <div className="job-meta-col">
                            <span className="job-dept">Corporate Office and Business Support</span>
                            <span className="job-location">Al Izdihar St, Muscat</span>
                            <span className="job-type">Full-time</span>
                            <span className="job-toggle-btn"><span className="toggle-icon">+</span></span>
                        </div>
                    </summary>
                    <div className="job-details">
                        <ul className="job-bullets">
                            <li>Drive product analytics initiatives to optimize user experience and product performance.</li>
                            <li>Design and maintain dashboards tracking product adoption, retention, and engagement metrics.</li>
                            <li>Partner with product and engineering teams to define tracking requirements and instrumentation.</li>
                        </ul>
                        <a href="" className="btn-apply-now">
                            <span>Apply now</span>
                            <span className="corner-triangle"></span>
                        </a>
                    </div>
                </details>

                {/* Position 2: Director of Finance (Expanded / Open by default) */}
                <details className="job-card" open>
                    <summary className="job-summary">
                        <div className="job-title-col">
                            <h3 className="job-title">Director of Finance</h3>
                        </div>
                        <div className="job-meta-col">
                            <span className="job-dept">Corporate Office and Business Support</span>
                            <span className="job-location">Al Izdihar St, Muscat</span>
                            <span className="job-type">Full-time</span>
                            <span className="job-toggle-btn"><span className="toggle-icon">+</span></span>
                        </div>
                    </summary>
                    <div className="job-details">
                        <ul className="job-bullets">
                            <li>Develop and implement financial strategies, policies, and procedures that support organizational objectives.</li>
                            <li>Lead the budgeting, forecasting, and long-term financial planning processes.</li>
                            <li>Oversee accounting, financial reporting, audit, and compliance functions to ensure accuracy and integrity.</li>
                        </ul>
                        <a href="" className="btn-apply-now">
                            <span>Apply now</span>
                            <span className="corner-triangle"></span>
                        </a>
                    </div>
                </details>

                {/* Position 3: Operations Senior Analyst */}
                <details className="job-card">
                    <summary className="job-summary">
                        <div className="job-title-col">
                            <h3 className="job-title">Operations Senior Analyst</h3>
                        </div>
                        <div className="job-meta-col">
                            <span className="job-dept">Corporate Office and Business Support</span>
                            <span className="job-location">Al Izdihar St, Muscat</span>
                            <span className="job-type">Full-time</span>
                            <span className="job-toggle-btn"><span className="toggle-icon">+</span></span>
                        </div>
                    </summary>
                    <div className="job-details">
                        <ul className="job-bullets">
                            <li>Analyze operational processes and recommend improvements to increase efficiency and reduce costs.</li>
                            <li>Collaborate with cross-functional teams to monitor key performance indicators and drive business objectives.</li>
                            <li>Prepare comprehensive analytical reports and presentations for senior management.</li>
                        </ul>
                        <button type="button" className="btn-apply-now">
                            <span>Apply now</span>
                            <span className="corner-triangle"></span>
                        </button>
                    </div>
                </details>
            </div>
        </div>

        {/* BOX 5: TAKE THE LEAP (APPLICATION FORM SECTION) */}
        <div className="box5 box4">
            <div className="box5-container">
                {/* Left Column: Image */}
                <div className="box5-img-wrap">
                    <img className="careersImg8" src="/careers-images/careersImg8.png" alt="Take the leap - Join NDC" />
                </div>

                {/* Right Column: Form */}
                <div className="box5-content">
                    <h2 className="form-title">Take the leap</h2>
                    <p className="form-subtitle">Step beyond limits and embrace new possibilities</p>

                    <form className="leap-form" onSubmit={(e) => e.preventDefault()}>
                        {/* Row 1: Full Name */}
                        <div className="form-group full-width">
                            <label htmlFor="fullName">Full Name</label>
                            <input type="text" id="fullName" name="fullName" />
                        </div>

                        {/* Row 2: Email ID & Contact No. */}
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="emailId">Email ID</label>
                                <input type="email" id="emailId" name="emailId" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="contactNo">Contact No.</label>
                                <input type="tel" id="contactNo" name="contactNo" />
                            </div>
                        </div>

                        {/* Row 3: Highest Education Qualification & Last 3 Experience */}
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="qualification">Highest Education Qualification</label>
                                <div className="select-wrapper">
                                    <select id="qualification" name="qualification">
                                        <option value="" disabled selected hidden></option>
                                        <option value="bachelors">Bachelor's Degree</option>
                                        <option value="masters">Master's Degree</option>
                                        <option value="diploma">Diploma</option>
                                        <option value="phd">Doctorate / PhD</option>
                                        <option value="highschool">High School</option>
                                    </select>
                                    <span className="select-arrow">&#9662;</span>
                                </div>
                            </div>
                            <div className="form-group">
                                <label htmlFor="experience">Last 3 Experience</label>
                                <div className="select-wrapper">
                                    <select id="experience" name="experience">
                                        <option value="" disabled selected hidden></option>
                                        <option value="0-1">0 - 1 Year</option>
                                        <option value="1-3">1 - 3 Years</option>
                                        <option value="3-5">3 - 5 Years</option>
                                        <option value="5+">5+ Years</option>
                                    </select>
                                    <span className="select-arrow">&#9662;</span>
                                </div>
                            </div>
                        </div>

                        {/* Row 4: Post Applied for & Upload CV */}
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="postApplied">Post Applied for</label>
                                <div className="select-wrapper">
                                    <select id="postApplied" name="postApplied">
                                        <option value="" disabled selected hidden></option>
                                        <option value="product-analytics">Senior Product Analytics Manager</option>
                                        <option value="director-finance">Director of Finance</option>
                                        <option value="operations-analyst">Operations Senior Analyst</option>
                                    </select>
                                    <span className="select-arrow">&#9662;</span>
                                </div>
                            </div>
                            <div className="form-group file-group">
                                <label>Upload CV</label>
                                <div className="file-upload-wrapper">
                                    <button type="button" className="btn-choose-file">Choose File</button>
                                    <span className="file-chosen-text">No file chosen</span>
                                </div>
                            </div>
                        </div>

                        {/* Row 5: reCAPTCHA */}
                        <div className="recaptcha-box">
                            <div className="recaptcha-left">
                                <input type="checkbox" id="recaptcha-check" className="recaptcha-checkbox" />
                                <label htmlFor="recaptcha-check" className="recaptcha-label">I'm not a robot</label>
                            </div>
                            <div className="recaptcha-right">
                                <img className="recaptchaLogo" src="/contact-images/recaptchaLogo.png" onError={(e) => { e.currentTarget.src = '/careers-images/recaptchaLogo.png'; }} alt="reCAPTCHA" />
                                <span className="recaptcha-text">reCAPTCHA</span>
                                <div className="recaptcha-links">
                                    <a href="#" target="_blank">Privacy</a> - <a href="#" target="_blank">Terms</a>
                                </div>
                            </div>
                        </div>

                        {/* Submit Button (without form submission functionality) */}
                        <div className="form-action-row">
                            <button type="button" className="btn-apply-now">
                                <span>Apply now</span>
                                <span className="corner-triangle"></span>
                            </button>
                        </div>
                    </form>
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
                    <li><a href="/invester">Investors</a></li>
                    <li><a href="/careers">Careers</a></li>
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

export default careers