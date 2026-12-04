import React from 'react'
import './blog.css'

const blog = () => {
  return (
    <div className="page-blog">

        {/* HEADER / NAVBAR */}
    <div id="header">
        <div className="header-container">
            <div className="header-left">
                <img className="logo" src="/about-images/NDC-logo-Eng 1.png" alt="NDC Logo" />
                <div className="breadcrumb">
                    <a href="/">Home</a> <span>&gt;</span> <a href="/blog">Media</a> <span>&gt;</span> <span className="current">Blogs</span>
                </div>
            </div>

            <div className="header-right">
                <div className="nevbar">
                    <a href="/">Home</a>
                    <a href="/about">Our Story</a>
                    <a href="/blog" className="dropdown-link">Our Business <span className="arrow"><img src="/blog-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                    <a href="/invester">Investors</a>
                    <a href="/careers">Careers</a>
                    <div className="media-dropdown-wrapper">
                        <a href="/blog" className="active dropdown-link">
                            Media <span className="arrow"><img src="/blog-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span>
                        </a>
                        <div className="media-dropdown-menu">
                            <a href="/news" className="media-dropdown-item">News &amp; Updates</a>
                            <a href="/blog" className="media-dropdown-item">Blogs</a>
                            <a href="/detail" className="media-dropdown-item">Detail</a>
                        </div>
                    </div>
                    <a href="/contact" className="btn-contact">Contact Us</a>
                    <a href="/cart" className="cart-link" title="Shopping Cart" aria-label="Shopping Cart"><img src="/blog-images/cart.png" alt="Shopping Cart" className="cart-icon" /><span className="cart-count-badge">0</span></a>
                </div>
            </div>
        </div>
    </div>


    
    {/* BOX 1: BLOG HEADER  */}

    <div id="content">
        <div className="box1">

            <div className="box1-top">
                <div className="head1-wrap">
                    <h1 className="head1">Tried and tested hacks<br />for smart living.</h1>
                </div>

                <div className="filters-wrap">
                    <div className="filter-item">
                        <span className="filter-title">Category</span>
                        <div className="filter-box">
                            <span className="filter-val">Personal Care</span>
                        </div>
                    </div>
                    <div className="filter-item">
                        <span className="filter-title">Year</span>
                        <div className="filter-box">
                            <span className="filter-val">2023</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>

        {/* BOX 2: KART 1 & KART 2 WITH BLOG IMAGES AND CONTENT */}
        <div className="box2">
            {/* Kart 1 */}
            <div className="kart kart1">
                <img className="blogImg1" src="/blog-images/blogImg1.png" alt="Washing machine clothes" />
                <div className="kart-content">
                    <span className="blog-date">APRIL 05, 2023</span>
                    <h2 className="blog-heading">Bahar announces winners of the 1st raffle draw of the 40th anniversary promotion.</h2>
                    <p className="pera1">Bahar, National Detergent Company's flagship brand, which marked its glorious 40th anniversary with a promotional campaign titled 'Celebrating 40 years of Trust - Everyone is a Winner',</p>
                </div>
            </div>

            {/* Kart 2 */}
            <div className="kart kart2">
                <img className="blogImg2" src="/blog-images/blogImg2.png" alt="Laboratory scientists" />
                <div className="kart-content">
                    <span className="blog-date">APRIL 05, 2023</span>
                    <h2 className="blog-heading">Bahar announces winners of the 1st raffle draw of the 40th anniversary promotion.</h2>
                    <p className="pera1">Bahar, National Detergent Company's flagship brand, which marked its glorious 40th anniversary with a promotional campaign titled 'Celebrating 40 years of Trust - Everyone is a Winner',</p>
                </div>
            </div>
        </div>

        {/* BOX 3: KART 3 & KART 4 WITH BLOG IMAGES AND CONTENT */}
        <div className="box3">
            {/* Kart 3 */}
            <div className="kart kart3">
                <img className="blogImg3" src="/blog-images/blogImg3.png" alt="Laboratory scientist with beaker" />
                <div className="kart-content">
                    <span className="blog-date">APRIL 05, 2023</span>
                    <h2 className="blog-heading">Bahar announces winners of the 1st raffle draw of the 40th anniversary promotion.</h2>
                    <p className="pera1">Bahar, National Detergent Company's flagship brand, which marked its glorious 40th anniversary with a promotional campaign titled 'Celebrating 40 years of Trust - Everyone is a Winner',</p>
                </div>
            </div>

            {/* Kart 4 */}
            <div className="kart kart4">
                <img className="blogImg4" src="/blog-images/blogImg4.png" alt="Woman taking laundry out of washing machine" />
                <div className="kart-content">
                    <span className="blog-date">APRIL 05, 2023</span>
                    <h2 className="blog-heading">Bahar announces winners of the 1st raffle draw of the 40th anniversary promotion.</h2>
                    <p className="pera1">Bahar, National Detergent Company's flagship brand, which marked its glorious 40th anniversary with a promotional campaign titled 'Celebrating 40 years of Trust - Everyone is a Winner',</p>
                </div>
            </div>
        </div>

        {/* BOX 4: KART 5 & KART 6 WITH BLOG IMAGES AND CONTENT */}
        <div className="box4">
            {/* Kart 5 */}
            <div className="kart kart5">
                <img className="blogImg5" src="/blog-images/blogImg5.png" alt="Laboratory scientist holding petri dish" />
                <div className="kart-content">
                    <span className="blog-date">APRIL 05, 2023</span>
                    <h2 className="blog-heading">Bahar announces winners of the 1st raffle draw of the 40th anniversary promotion.</h2>
                    <p className="pera1">Bahar, National Detergent Company's flagship brand, which marked its glorious 40th anniversary with a promotional campaign titled 'Celebrating 40 years of Trust - Everyone is a Winner',</p>
                </div>
            </div>

            {/* Kart 6 */}
            <div className="kart kart6">
                <img className="blogImg6" src="/blog-images/blogImg6.png" alt="Washing machine on beach with towels" />
                <div className="kart-content">
                    <span className="blog-date">APRIL 05, 2023</span>
                    <h2 className="blog-heading">Bahar announces winners of the 1st raffle draw of the 40th anniversary promotion.</h2>
                    <p className="pera1">Bahar, National Detergent Company's flagship brand, which marked its glorious 40th anniversary with a promotional campaign titled 'Celebrating 40 years of Trust - Everyone is a Winner',</p>
                </div>
            </div>
        </div>

        {/* BOX 5: BLOG DETAIL SECTION */}
        <div className="box5">
            <div className="detail-header">
                <h1 className="head1 head5">Bahar announces winners of the first raffle draw of the 40th anniversary promotion.</h1>
                <span className="detail-date">APRIL 05, 2023</span>
            </div>

            <div className="detail-img-wrap">
                <img className="detailImg1" src="/detail-images/detailImg1.png" alt="Bahar 40th anniversary first raffle draw winners" />
            </div>

            <div className="detail-body">
                <h2 className="head2">Bahar, National Detergent Company</h2>
                <p className="pera1">Bahar, National Detergent Company's flagship brand, which marked its glorious 40th anniversary with a promotional campaign titled 'Celebrating 40 years of Trust - Everyone is a Winner', has announced names of the 16 lucky winners of its first raffle draw during the draw conducted in Ramez hypermarket, seeb.</p>
                <p className="pera2">The draw was held recently at its head office to pick four winners each for iPad, iPhone 14, Samsung Galaxy Fold and 25 grams gold coins. As per the final list, Dawood Suleiman, Nazar, Juma Rashid and Nasna are the winners of 25 grams gold coins each; AlHassan Ali Al Busaidi, Abdulla Suleiman, Najeeb and Ayoob are the winners of iPhone 14; Shabna, Niyas, Sumith and Nadia are the winners of Samsung Galaxy Fold and Hamed Al Busaidi, Nassen, Mariam and Fouziya Salem are the winners of iPads.</p>

                <h3 className="head3">The Promotional Campaign</h3>
                <p className="pera3">The promotional campaign, which will run until March 31st, is designed to ensure that everyone is, literally, a winner with a ‘scratch and win’ coupon that guarantees a host of exciting prizes - ranging from one gram gold coins and pans from Tefal to flasks from Zojirushi brand, in addition to a host of others - to every customer that buys Bahar products. Designed to celebrate 40 years with 40 mega winners, the campaign will follow up the first raffle draw with a second one following the conclusion of the campaign period.</p>
                <p className="pera4">Congratulating the winners of the first draw, Anish Kumar, Head of Sales & Marketing said, “We are overwhelmed by the response our campaign generated in the market and the positive feedback we received from the customers. It is heartening to see our customers appreciate the opportunity to win prizes by simply scratching the campaign coupons. This has been a gratifying experience for Bahar too, as it provided us a platform to express our gratitude to our customers from all walks of life. The very promise behind the campaign was to enhance our customers’ buying experience and, literally say ‘thank you’ for patronizing our products over the last forty years.”</p>
            </div>
        </div>

         <div className="box6">
            <div className="inner-container" >
               <img className="detailImg2" src="/detail-images/detailImg2.png" alt="" />
               <div className="detail-body2">
                 <h2 className="head4">Best Value for<br /> Money to Customers</h2>
                 <p className="pera5">As the best regional supplier of branded home and personal care products in the Middle East, NDC believes in giving best value for money to customers. Bahar, a household name in the Sultanate, brings this legacy to customers through its ever-growing range of products. A 100 percent Omani brand, it has a clear understanding of the local markets and continues to expand its products and services to cater to consumers who have stayed loyal to the brand over the years.</p>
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

export default blog