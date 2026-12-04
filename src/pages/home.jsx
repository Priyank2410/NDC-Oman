import React from 'react'
import './home.css'

const home = () => {
  return (
    <div className="page-home">
        {/* HERO HEADER SECTION */}
    <div className="hero-section">
        <img className="img1" src="/home-images/home1.png" alt="Built for modern living" />

        {/* HEADER ON TOP OF IMAGE 1 */}
        <div id="header">
            <div className="header-container">
                <div className="header-left">
                    <a href="/">
                        <img className="logo" src="/about-images/NDC-logo-Eng 1.png" alt="NDC Logo" />
                    </a>
                </div>

                <div className="header-right">
                    <div className="header-nav-wrap">
                        <div className="nevbar">
                            <a href="/" className="active">Home</a>
                            <a href="/about">Our Story</a>
                            <a href="/fabric" className="dropdown-link">Our Business <span className="arrow"><img src="/home-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                            <a href="/invester">Investors</a>
                            <a href="/careers">Careers</a>
                            <div className="media-dropdown-wrapper">
                        <a href="/news" className="dropdown-link">Media <span className="arrow"><img src="/home-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                        <div className="media-dropdown-menu">
                            <a href="/news" className="media-dropdown-item">News & Updates</a>
                            <a href="/blog" className="media-dropdown-item">Blogs</a>
                            <a href="/detail" className="media-dropdown-item">Detail</a>
                        </div>
                    </div>
                        </div>
                        <div className="contact-box" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '16px' }}>
                            <a href="/contact" className="btn-contact">
                                <span>Contact Us</span>
                            </a>
                            <a href="/cart" className="cart-link" title="Shopping Cart" aria-label="Shopping Cart">
                                <img src="/home-images/cart.png" alt="Shopping Cart" className="cart-icon" />
                                <span className="cart-count-badge">0</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>

    <div id="content">

        {/* OUR STORY SECTION */}
        <div className="section-story">
            <div className="story-left">
                <p className="pera1">OUR STORY</p>
                <h1 className="head1">How a Small Idea Made a Big Splash</h1>
            </div>
            <div className="story-right">
                <p className="pera2">From humble beginnings to becoming a trusted name across homes and shelves, we've come
                    a long way.</p>
                <p className="pera3">Curious how we got there?</p>
                <button className="button1">Let's rewind</button>
            </div>
        </div>

        {/* IT ALL STARTED SECTION */}
        <div className="section-started">
            <div className="box1"></div>
            <div className="box2"></div>
            <img className="img2" src="/home-images/home2.png" alt="" />
            <div className="started-right">
                <h1 className="head2">It all started with a batch of detergent</h1>
                <p className="pera4">In 1981, we rolled up our sleeves and got to work.</p>
                <p className="pera5">What started with a vision from our founder, Mr. Abdul Hussain Bin Bhacker Al Lawati,
                    has grown<br />into a powerhouse of care products made right<br />here in Oman. That mission still holds
                    strong. So<br />do our products.</p>
            </div>
        </div>

        {/* WHAT WE DO SECTION */}
        <div className="section-whatwedo">
            <div className="box3">
                <h1 className="head3">What we do besides making a lot of bubbles</h1>
                <p className="pera6">We offer detergent powders, liquid cleaners, shampoos, soaps, dishwashing liquids,
                    disinfectants, fabric softeners... the list goes on. Plus, we have a full Sulphonation division for
                    LABSA, and an I&amp;I division that caters to the Oil &amp; Gas and Construction industry with the
                    same level of care.</p>
            </div>
            <img className="img3" src="/home-images/home3.png" alt="" />
        </div>

        {/* WHERE IT ALL HAPPENS SECTION */}
        <div className="section-where">
            <div className="box4">
                <img className="img4" src="/home-images/home4.png" alt="" />
            </div>
            <div className="box5">
                <h1 className="head4">Where it all happens</h1>
                <p className="pera7">With five manufacturing units across Sohar, Ghala, and Rusayl, we don't just make
                    products, we make scale happen.</p>
                <p className="pera8">Consistency, efficiency, and a little bit of pride go into every product we make.</p>
            </div>
        </div>

        {/* A FEW NAMES SECTION */}
        <div className="section-names">
            <div className="box6">
                <h1 className="head5">A few names you might recognize</h1>
                <p className="pera9">You've probably seen our name on a shelf, or ten. Bahar, No.1, Gentil, Dzire, Luv, and
                    Farah aren't just products. They're what people reach for every single day, often without even a
                    second thought.</p>
            </div>
            <div className="box7">
                <img className="img5" src="/home-images/home5.png" alt="" />
            </div>
        </div>

        {/* CERTIFIABLY COMMITTED SECTION */}
        <div className="section-certified">
            <div className="box9">
                <img className="img6" src="/home-images/home6.png" alt="" />
            </div>
            <div className="box8">
                <h1 className="head6">Certifiably committed</h1>
                <p className="pera10">We were the first ISO-certified soap and detergent company in the region. Over the
                    years, our work has been recognized with many awards. But what really matters is how our products
                    perform in the real world. Because quality is our habit.</p>
            </div>
        </div>

        {/* THE THOUGHT BEHIND IT ALL SECTION */}
        <div className="section-thought">
            <img className="img7" src="/home-images/home7.png" alt="" />
            <h1 className="head7">The thought behind it all</h1>

            <div className="vision-mission-row">
                <div className="vm-card">
                    <div className="vm-icon-wrap">
                        <img className="background1" src="/home-images/Rectangle background.png" alt="" />
                        <img className="mini1" src="/home-images/mini1.png" alt="" />
                    </div>
                    <div className="box10">
                        <h1 className="head8">Vision</h1>
                        <p className="pera11">We enhance everyday lives by providing exceptional customer experiencing
                            through innovative and sustainable products and services</p>
                    </div>
                </div>
                <img className="line1" src="/home-images/Line 1.png" alt="" />
                <div className="vm-card">
                    <div className="vm-icon-wrap">
                        <img className="background2" src="/home-images/Rectangle background.png" alt="" />
                        <img className="mini2" src="/home-images/mini2.png" alt="" />
                    </div>
                    <div className="box11">
                        <h1 className="head9">Mission</h1>
                        <p className="pera12">To enrich households with high-quality, innovative, &amp; sustainable consumer
                            products and services across Laundry, Home Care, and Personal Care. We are committed to
                            delivering excellence through trusted solutions that simplify everyday life. As we grow, we
                            continue to innovate and expand, creating long-term value for our customers, partners, and
                            stakeholders.</p>
                    </div>
                </div>
            </div>

            <img className="line2" src="/home-images/Line 2.png" alt="" />

            <div className="box12">
                <h1 className="head10">Values</h1>
                <div className="values-icons">
                    <img className="v" src="/home-images/v1.png" alt="" />
                    <img className="v" src="/home-images/v2.png" alt="" />
                    <img className="v" src="/home-images/v3.png" alt="" />
                    <img className="v" src="/home-images/v4.png" alt="" />
                    <img className="v" src="/home-images/v5.png" alt="" />
                </div>
            </div>

        </div>

        {/* NOW MEET THE NAMES SECTION */}
        <div className="section-brands">
            <div className="brands-row">
                <div className="brands-left">
                    <p className="pera15">YOU'VE HEARD OUR STORY</p>
                    <h1 className="head13">Now meet the names that bring it to life</h1>
                </div>
                <div className="box14">
                    <p className="pera13">NDC products have made a name for themselves in every household by making brands
                        which not only have the safest ingredients but also promote the essence of Arabia. Bahar, NDC's
                        flagship brand, is also the highest selling one in the Sultanate of Oman.</p>
                    <h1 className="head11">10,000+</h1>
                    <p className="pera14">Retailers</p>
                    <h1 className="head12">20+</h1>
                </div>
            </div>

            <container className="box15">
                <div id="empty"><img className="banner" src="/home-images/bahar.png" alt="" /></div>
                <div id="empty"><img className="banner" src="/home-images/N01.png" alt="" /></div>
                <div id="empty"><img className="banner" src="/home-images/farah.png" alt="" /></div>
                <div id="empty"><img className="banner" src="/home-images/pinex.png" alt="" /></div>
                <div id="empty"><img className="banner" src="/home-images/site.png" alt="" /></div>
            </container>

            <container className="box16">
                <div id="emptyrow"><img className="slid" src="/home-images/luv.png" alt="" /></div>
                <div id="emptyrow"><img className="slid" src="/home-images/bliss.png" alt="" /></div>
                <div id="emptyrow"><img className="slid" src="/home-images/gentil.png" alt="" /></div>
                <div id="emptyrow"><img className="slid" src="/home-images/dzire.png" alt="" /></div>
                <div id="emptyrow"><img className="slid" src="/home-images/nada.png" alt="" /></div>
            </container>
        </div>

        {/* AQUAPETRO SECTION */}
        <div className="box17">
            <div className="aqua-left">
                <h1 className="head14">AquaPetro Chemicals</h1>
                <p className="pera16">Welcome to AquaPetro Chemicals, A Division of The National Detergent Co. SAOG We
                    strive to create a sustainable future by delivering high-quality, cutting-edge solutions that
                    enhance the lives of people worldwide.</p>
                <button className="button2">Discover</button>
            </div>
            <div className="aqua-right">
                <img className="grp" src="/home-images/group.png" alt="" />
                <img className="apc" src="/home-images/apc.png" alt="" />
            </div>
        </div>

        {/* SOAP OPERA SECTION */}
        <h1 className="head15">Welcome to our soap opera!</h1>
        <p className="pera17">HERE'S SOME BTS OF HOW WE OPERATE.</p>

        <img className="brand" src="/home-images/brandpost.png" alt="" />

        {/* FROM THE PEOPLE / KARTS SECTION */}
        <div className="direction-section">
            <div className="direction-header">
                <h1 className="head-direction">From the people<br />that define our direction</h1>
                <button className="btn-products">Products</button>
            </div>

            <div className="karts-row">
                {/* Testimonial 1 */}
                <div className="kart">
                    <div className="kart-top">
                        <div className="kart-info">
                            <h3 className="kart-name">Mrs. Asma<br />al Rawahi</h3>
                            <p className="kart-role">Loyal Bahar User</p>
                        </div>
                        <img className="idphoto" id="photo" src="/home-images/idphoto.png" alt="Mrs. Asma al Rawahi" />
                    </div>
                    <div className="kart-quote">&#10077;</div>
                    <div className="kart-body">
                        <p className="kart-text">It's a good detergent powder.<br />Its famous and cleansing action is great
                            with good result. It washes</p>
                        <p className="kart-text">every type cloth like linen, nylon, fabric, silk, jeans etc.<br />I use this
                            detergent daily.</p>
                    </div>
                </div>

                {/* Testimonial 2 */}
                <div className="kart">
                    <div className="kart-top">
                        <div className="kart-info">
                            <h3 className="kart-name">Mrs. Asma<br />al Rawahi</h3>
                            <p className="kart-role">Loyal Bahar User</p>
                        </div>
                        <img className="idphoto" id="photo" src="/home-images/idphoto.png" alt="Mrs. Asma al Rawahi" />
                    </div>
                    <div className="kart-quote">&#10077;</div>
                    <div className="kart-body">
                        <p className="kart-text">It's a good detergent powder.<br />Its famous and cleansing action is great
                            with good result. It washes</p>
                        <p className="kart-text">every type cloth like linen, nylon, fabric, silk, jeans etc.<br />I use this
                            detergent daily.</p>
                    </div>
                </div>

                {/* Testimonial 3 */}
                <div className="kart">
                    <div className="kart-top">
                        <div className="kart-info">
                            <h3 className="kart-name">Mrs. Asma<br />al Rawahi</h3>
                            <p className="kart-role">Loyal Bahar User</p>
                        </div>
                        <img className="idphoto" id="photo" src="/home-images/idphoto.png" alt="Mrs. Asma al Rawahi" />
                    </div>
                    <div className="kart-quote">&#10077;</div>
                    <div className="kart-body">
                        <p className="kart-text">It's a good detergent powder.<br />Its famous and cleansing action is great
                            with good result. It washes</p>
                        <p className="kart-text">every type cloth like linen, nylon, fabric, silk, jeans etc.<br />I use this
                            detergent daily.</p>
                    </div>
                </div>
            </div>

            {/* Divider Line */}
            <div className="impact-divider"></div>

            {/* Creating Impact Beyond Products Header */}
            <div className="impact-header">
                <h1 className="head-impact">Creating Impact Beyond Products</h1>
                <p className="pera-impact">At NDC, we go beyond manufacturing to create positive impact through community
                    engagement, people development, and environmental stewardship: Every initiative reflects our
                    commitment to building stronger communities, empowering people, and creating a more sustainable
                    future.</p>
            </div>

            {/* Impact Cards (kart1, kart2, kart3) with overlay content */}
            <div className="impact-cards-row">
                {/* Card 1: Community Impact */}
                <div className="impact-card kart1">
                    <img className="impact-bg" src="/home-images/kart1.png" alt="Community Impact" />
                    <div className="impact-overlay">
                        <h3 className="impact-card-title">Community Impact</h3>
                        <div className="impact-pills">
                            <span className="impact-pill"> Education for Kids</span>
                            <span className="impact-pill"> Bahar Clean Oman Campaign</span>
                            <span className="impact-pill"> Support for Cancer &amp; Blind Associations</span>
                            <span className="impact-pill"> Supporting communities through outreach, partnerships, and
                                awareness programs</span>
                        </div>
                    </div>
                </div>

                {/* Card 2: People & Development */}
                <div className="impact-card kart2">
                    <img className="impact-bg" src="/home-images/kart2.png" alt="People & Development" />
                    <div className="impact-overlay">
                        <h3 className="impact-card-title">People & Development</h3>
                        <div className="impact-pills">
                            <span className="impact-pill"> 5.7% Workforce Growth</span>
                            <span className="impact-pill"> 8 Graduate Trainees</span>
                            <span className="impact-pill"> Zero Workplace Fatalities investing in talent, well-being, and a
                                safe, inclusive workplace</span>
                        </div>
                    </div>
                </div>

                {/* Card 3: Environmental Stewardship */}
                <div className="impact-card kart3">
                    <img className="impact-bg" src="/home-images/kart3.png" alt="Environmental Stewardship" />
                    <div className="impact-overlay">
                        <h3 className="impact-card-title">Environmental Stewardship</h3>
                        <div className="impact-pills">
                            <span className="impact-pill"> 18.8% Lower Emissions</span>
                            <span className="impact-pill"> 20% Less Water Use</span>
                            <span className="impact-pill"> 45% Less Waste Driving sustainable growth through responsible
                                resource management</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>

        {/* EDUCATION FOR KIDS / CSR SECTION */}
        <div className="education-csr-section">
            {/* Top CSR Banner (Want to learn more?) */}
            <div className="csr-banner-wrapper">
                <img className="csr-top-bubble" src="/404-images/bubble1.png" alt="Bubble" />
                <div className="csr-banner">
                    <div className="csr-text">
                        <h3 className="csr-title">Want to learn more?</h3>
                        <p className="csr-subtitle">Explore our CSR report here</p>
                    </div>
                    <a href="#" className="csr-btn">
                        {/* <svg className="csr-icon-chart" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="2"/>
                            <path d="M7 16v-3M12 16v-6M17 16v-9"/>
                        </svg> */}
                        <span>ESG 2025 Report pdf</span>
                        {/* <svg className="csr-icon-download" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="M12 8v8M8 12l4 4 4-4"/>
                        </svg> */}
                    </a>
                </div>
            </div>

            {/* Education For Kids Main Content */}
            <div className="education-container">
                {/* Left Title */}
                <div className="education-title-col">
                    <h2 className="education-title">Education<br />for kids</h2>
                </div>

                {/* Center Video & Overlapping Stats Cards */}
                <div className="education-visual-col">
                    <div className="education-img-wrap">
                        <video className="education-video" autoplay loop muted playsinline poster="/home-images/education.png">
                            <source src="/home-images/educationVideo.mp4" type="video/mp4" />
                            <source src="/invester-images/homeVideo.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                        
                        {/* Stat Card 1: Access to Quality Education (Bottom Left) */}
                        <div className="edu-stat-card stat-access">
                            <img className="edu-bubble-access" src="/404-images/bubble1.png" alt="Bubble" />
                            <p className="edu-stat-label">Access to<br />Quality Education</p>
                            <div className="edu-stat-bottom">
                                <span className="edu-stat-value">80%</span>
                                <a href="#" className="edu-stat-link">Explore <span className="edu-arrow">&#8599;</span></a>
                            </div>
                        </div>

                        {/* Stat Card 2: Infrastructure Development (Top Right) */}
                        <div className="edu-stat-card stat-infra">
                            <p className="edu-stat-label">Infrastructure<br />Development</p>
                            <span className="edu-stat-value">23mn</span>
                        </div>

                        {/* Stat Card 3: Skill-Building Workshops (Middle Right) */}
                        <div className="edu-stat-card stat-skills">
                            <p className="edu-stat-label">Skill-Building<br />Workshops</p>
                            <span className="edu-stat-value">10K+</span>
                        </div>
                    </div>
                </div>

                {/* Right Description Paragraph */}
                <div className="education-desc-col">
                    <p className="education-text">
                        At NDC, we believe every child deserves the opportunity to learn, grow, and thrive. Our CSR education programs support underprivileged communities by providing access to quality learning resources, school supplies, and safe learning environments. By investing in education today, we're shaping a brighter, more empowered tomorrow.
                    </p>
                </div>
            </div>

            {/* Decorative floating bubble at bottom right */}
            <img className="edu-bottom-bubble" src="/404-images/bubble1.png" alt="Bubble" />
        </div>

        {/* MAP / LOCATIONS SECTION */}
        <div className="map-section">
            <h1 className="map-title">Here's where you can find us</h1>
            <div className="map-container">
                <img className="map-bg" src="/home-images/MAP.png" alt="Middle East Map" />
                <div className="locations-grid">
                    {/* Column 1: Oman */}
                    <div className="location-col">
                        <h4 className="country-name">Oman</h4>
                        <ul className="cities-list">
                            <li>Adam</li>
                            <li>Al Ashkharah</li>
                            <li>Al Buraimi</li>
                            <li>Al Jazer</li>
                            <li>Al Madina</li>
                            <li>Masirah</li>
                            <li>Mudhaybi</li>
                            <li>Mudhaireb</li>
                            <li>Muscat</li>
                            <li>Muttrah</li>
                            <li>Nizwa</li>
                        </ul>
                    </div>

                    {/* Column 2: Kuwait */}
                    <div className="location-col">
                        <h4 className="country-name">Kuwait</h4>
                        <ul className="cities-list">
                            <li>Al Ahmadi</li>
                            <li>Hawalli</li>
                            <li>Al Farwaniyah</li>
                            <li>Ar Riqqah</li>
                            <li>Al Manqaf</li>
                            <li>Al Fintas</li>
                            <li>Janub as Surrah</li>
                        </ul>
                    </div>

                    {/* Column 3: Bahrain */}
                    <div className="location-col">
                        <h4 className="country-name">Bahrain</h4>
                        <ul className="cities-list">
                            <li>Manama</li>
                            <li>Muharraq</li>
                            <li>Hamad Town</li>
                            <li>Riffa</li>
                            <li>A'ali</li>
                            <li>Sitra</li>
                            <li>Jidhafs</li>
                            <li>Isa Town</li>
                            <li>Budaiya</li>
                            <li>Diraz</li>
                        </ul>
                    </div>

                    {/* Column 4: Saudi Arabia */}
                    <div className="location-col">
                        <h4 className="country-name">Saudi Arabia</h4>
                        <ul className="cities-list">
                            <li>Riyadh</li>
                            <li>Jeddah</li>
                            <li>Dammam</li>
                            <li>Mecca</li>
                            <li>Medina</li>
                        </ul>
                    </div>

                    {/* Column 5: UAE */}
                    <div className="location-col">
                        <h4 className="country-name">UAE</h4>
                        <ul className="cities-list">
                            <li>Abu Dhabi</li>
                            <li>Ajman</li>
                            <li>Al Ain</li>
                            <li>Dubai</li>
                            <li>Fujairah</li>
                            <li>Sharjah</li>
                            <li>Ras Al Khaimah</li>
                            <li>Umm Al Quwain</li>
                        </ul>
                    </div>

                    {/* Column 6: Qatar */}
                    <div className="location-col">
                        <h4 className="country-name">Qatar</h4>
                        <ul className="cities-list">
                            <li>Abu az Zuluf</li>
                            <li>Abu Thaylah</li>
                            <li>Ad Dawhah al Jadidah</li>
                            <li>Al 'Arish</li>
                            <li>Al Bida' ash Sharqiyah</li>
                            <li>Al Ghanim</li>
                            <li>Al Ghuwariyah</li>
                            <li>Al Hilal al Gharbiyah</li>
                            <li>Al Hilal ash Sharqiyah</li>
                            <li>Al Hitmi</li>
                            <li>Al Jasrah</li>
                        </ul>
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

        <div className="box18"></div>

    </div>
    </div>
  )
}

export default home