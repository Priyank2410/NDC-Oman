import React, { useState } from 'react'
import './contact.css'

const API_URL = import.meta.env.VITE_API_URL;

const Contact = () => {
    // 1. State for each form field
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [contactNo, setContactNo] = useState("");
    const [interestedProducts, setInterestedProducts] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState("");

    // 3. Async function to send POST request
    const sendContact = async (e) => {
        e.preventDefault();

        // 8. Validate required fields
        if (!name || !email) {
            alert("Please fill all the fields");
            return;
        }

        // 4. Collect form values into an object
        const newContact = {
            name,
            email,
            contactNo,
            interestedProducts,
            message
        };

        try {
            // 5. Send POST request to server
            const response = await fetch(`${API_URL}/send-email`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newContact)
            });

            // 6. Handle failed HTTP response
            if (!response.ok) {
                alert("Something went wrong");
                setStatus("Email sending failed!");
                return;
            }

            // 7. Parse JSON response and log data
            const data = await response.json();
            console.log(data);

            if (data.success) {
                setStatus("Message sent successfully!");
                setName("");
                setEmail("");
                setContactNo("");
                setInterestedProducts("");
                setMessage("");
            } else {
                setStatus("Email sending failed!");
            }
        } catch (error) {
            console.log(error);
            alert("Something went wrong");
            setStatus("Something went wrong!");
        }
    };

  return (
    <div className="page-contact">
        {/* HEADER / NAVBAR */}
    <div id="header">
        <div className="header-container">
            <div className="header-left">
                <img className="logo" src="/about-images/NDC-logo-Eng 1.png" alt="NDC Logo" />
                <div className="breadcrumb">
                    <a href="/">Home</a> <span>&gt;</span> <span className="current">Contact</span>
                </div>
            </div>

            <div className="header-right">
                <div className="nevbar">
                    <a href="/">Home</a>
                    <a href="/about">Our Story</a>
                    <a href="/fabric" className="dropdown-link">Our Business <span className="arrow"><img src="/contact-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                    <a href="/invester">Investors</a>
                    <a href="/careers">Careers</a>
                    <div className="media-dropdown-wrapper">
                        <a href="/news" className="dropdown-link">Media <span className="arrow"><img src="/contact-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                        <div className="media-dropdown-menu">
                            <a href="/news" className="media-dropdown-item">News & Updates</a>
                            <a href="/blog" className="media-dropdown-item">Blogs</a>
                            <a href="/detail" className="media-dropdown-item">Detail</a>
                        </div>
                    </div>
                    <a href="/contact" className="btn-contact">Contact Us</a>
                    <a href="/cart" className="cart-link" title="Shopping Cart" aria-label="Shopping Cart"><img src="/contact-images/cart.png" alt="Shopping Cart" className="cart-icon" /><span className="cart-count-badge">0</span></a>
                </div>
            </div>
        </div>
    </div>

    {/* MAIN CONTENT */}
    <div id="content">
        {/* BOX 1: CONTACT FORM & IMAGE SECTION */}
        <div className="box1">
            <div className="content">
                <h1 className="head1">Got something on your mind?<br />Let's connect.</h1>

                {/* 2. Form UI with direct onChange setters */}
                <form className="contact-form" onSubmit={sendContact}>
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input type="text"
                                   id="name"
                                   value={name}
                                   onChange={(e) => setName(e.target.value)}
                                   required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email ID</label>
                            <input type="email"
                                   id="email"
                                   value={email}
                                   onChange={(e) => setEmail(e.target.value)}
                                   required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="contact-no">Contact No.</label>
                            <input type="tel"
                                   id="contact-no"
                                   value={contactNo}
                                   onChange={(e) => setContactNo(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="interested-products">Interested Products</label>
                            <div className="select-wrapper">
                                <select id="interested-products"
                                        value={interestedProducts}
                                        onChange={(e) => setInterestedProducts(e.target.value)}>
                                    <option value="" disabled hidden></option>
                                    <option value="detergents">Detergents & Laundry Care</option>
                                    <option value="dishwashing">Dishwashing Products</option>
                                    <option value="surface-cleaner">Surface & Home Cleaners</option>
                                    <option value="personal-care">Personal Care</option>
                                    <option value="industrial">Industrial Chemical Solutions</option>
                                </select>
                                <span className="select-arrow">&#9662;</span>
                            </div>
                        </div>
                    </div>

                    <div className="form-group full-width file-group">
                        <label>Company Profile</label>
                        <div className="file-upload-wrapper">
                            <button type="button" className="btn-choose-file">Choose File</button>
                            <span className="file-chosen-text">No file chosen</span>
                        </div>
                    </div>

                    <div className="form-group full-width">
                        <label htmlFor="message">Message</label>
                        <textarea id="message"
                                  rows="1"
                                  value={message}
                                  onChange={(e) => setMessage(e.target.value)}></textarea>
                    </div>

                    <div className="form-bottom-row">
                        {/* reCAPTCHA Widget */}
                        <div className="recaptcha-box">
                            <div className="recaptcha-left">
                                <input type="checkbox" id="recaptcha-check" className="recaptcha-checkbox" />
                                <label htmlFor="recaptcha-check" className="recaptcha-label">I'm not a robot</label>
                            </div>
                            <div className="recaptcha-right">
                                <img className="recaptchaLogo" src="/contact-images/recaptchaLogo.png" alt="reCAPTCHA" />
                                <span className="recaptcha-text">reCAPTCHA</span>
                                <div className="recaptcha-links">
                                    <a href="#" target="_blank">Privacy</a> - <a href="#" target="_blank">Terms</a>
                                </div>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button type="submit" className="btn-submit">
                            <span>Submit</span>
                            <span className="btn-arrow">&#9662;</span>
                        </button>
                    </div>
                </form>
                {status && <p>{status}</p>}
                
            </div>

            <img className="contactImg1" src="/contact-images/contactImg1.png" alt="Got something on your mind? Let's connect." />
        </div>

        {/* BOX 2: CONTACT DETAILS SECTION */}
        <div className="box2">
            <img className="contactImg2" src="/contact-images/contactImg2.png" alt="The National Detergent Co. SAOG Leadership Team" />
            <div className="content">
                <h2 className="head2">Contact Us</h2>
                <p className="subhead2">We'd love to hear what's on your mind.</p>

                <h3 className="company-name">The National Detergent Co. SAOG.</h3>

                <div className="contact-list">
                    <div className="contact-item">
                        <span className="contact-icon">
                            <img src="/contact-images/location_on.png" alt="Location" />
                        </span>
                        <span className="contact-text">PO Box 3104, PC 112, Ruwi, Sultanate Of Oman.</span>
                    </div>

                    <div className="contact-item">
                        <span className="contact-icon">
                            <img src="/contact-images/phone_in_talk.png" alt="Phone" />
                        </span>
                        <span className="contact-text">(968) 24493824</span>
                    </div>

                    <div className="contact-item">
                        <span className="contact-icon">
                            <img src="/contact-images/print.png" alt="Fax / Print" />
                        </span>
                        <span className="contact-text">(968) 24492145</span>
                    </div>

                    <div className="contact-item">
                        <span className="contact-icon">
                            <img src="/contact-images/mark_email_unread.png" alt="Email" />
                        </span>
                        <span className="contact-text"><a href="mailto:customercare@ndcoman.com">customercare@ndcoman.com</a></span>
                    </div>
                </div>
            </div>
        </div>

        {/* BOX 3: FAQ SECTION */}
        <div className="box3">
            <h2 className="head3">A few things people often ask</h2>

            <div className="faq-list">
                <details className="faq-item" open>
                    <summary className="faq-question">
                        <span>What is NDC Oman?</span>
                        <span className="faq-icon"></span>
                    </summary>
                    <div className="faq-answer">
                        <p>National Detergent Company (NDC), established in 1981 in Oman, is a leading manufacturer of detergents, soaps, and hygiene products trusted across the Middle East and international markets.</p>
                    </div>
                </details>

                <details className="faq-item">
                    <summary className="faq-question">
                        <span>What products does NDC Oman manufacture?</span>
                        <span className="faq-icon"></span>
                    </summary>
                    <div className="faq-answer">
                        <p>NDC manufactures a comprehensive range of laundry detergents (powders and liquids), dishwashing liquids, surface cleaners, disinfectants, soaps, and industrial chemicals like LABSA.</p>
                    </div>
                </details>

                <details className="faq-item">
                    <summary className="faq-question">
                        <span>Are NDC products available outside Oman?</span>
                        <span className="faq-icon"></span>
                    </summary>
                    <div className="faq-answer">
                        <p>Yes, NDC products are exported and distributed widely across the GCC, Middle East, Africa, and other international markets.</p>
                    </div>
                </details>

                <details className="faq-item">
                    <summary className="faq-question">
                        <span>What are NDC's popular brands?</span>
                        <span className="faq-icon"></span>
                    </summary>
                    <div className="faq-answer">
                        <p>NDC's popular brands include Bahar, No.1, Farah, Bliss, Gentil, Dzire, Luv, Pinex, and Nada across home, fabric, and personal care.</p>
                    </div>
                </details>

                <details className="faq-item">
                    <summary className="faq-question">
                        <span>How can I buy NDC products in Oman?</span>
                        <span className="faq-icon"></span>
                    </summary>
                    <div className="faq-answer">
                        <p>NDC products are widely available at all major hypermarkets, supermarkets, and local retail stores across the Sultanate of Oman.</p>
                    </div>
                </details>
            </div>
        </div>

        {/* BOX 4: SOCIAL STORIES SECTION */}
        <div className="box4">
            <h2 className="head4">Follow us for real-time NDC stories</h2>

            <div className="social-tabs">
                <a href="https://www.facebook.com" target="_blank" className="social-tab " aria-label="Facebook">
                    <img className="facebookLogo" src="/contact-images/facebookLogo.png" alt="Facebook" />
                </a>
                <a href="https://www.instagram.com" target="_blank" className="social-tab" aria-label="Instagram">
                    <img className="instagramLogo" src="/contact-images/instagramLogo.png" alt="Instagram" />
                </a>
                <a href="https://www.linkedin.com" target="_blank" className="social-tab" aria-label="LinkedIn">
                    <img className="linkdinLogo linkedinLogo" src="/contact-images/linkedinLogo.png" alt="LinkedIn" />
                </a>
            </div>

            <div className="stories-grid">
                <div className="story-card">
                    <img className="contactImg contactImg3" src="/contact-images/contactImg3.png" alt="Bahar Concentrated Fabric Conditioner Splash" />
                </div>
                <div className="story-card">
                    <img className="contactImg contactImg4" src="/contact-images/contactImg4.png" alt="Bahar Fabric Softener Folded Laundry" />
                </div>
                <div className="story-card">
                    <img className="contactImg contactImg5" src="/contact-images/contactImg5.png" alt="Bahar Detergent Washing Machine Clothes" />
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

export default Contact