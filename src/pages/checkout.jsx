import React, { useState, useEffect } from 'react';
import './checkout.css';
import { getItemUnitPrice, calculateCartTotals } from '../utils/pricing';

const PAYMENT_METHODS = [
  { id: 'cod', value: 'Cash on Delivery', desc: 'Pay with cash when your order arrives' },
  { id: 'card', value: 'Credit / Debit Card', desc: 'Visa, Mastercard & local bank cards' },
  { id: 'online', value: 'Online Payment / Bank Transfer', desc: 'Instant digital or bank settlement' }
];

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    houseNumber: '',
    streetArea: '',
    city: '',
    state: '',
    pinCode: '',
    paymentMethod: 'Cash on Delivery'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ndc_cart');
      if (saved) {
        const items = JSON.parse(saved);
        if (Array.isArray(items)) {
          setCartItems(items);
        }
      }
    } catch (e) {
      console.error('Error reading cart:', e);
    }
  }, []);

  const {
    totalItemsCount,
    subtotalAmount,
    deliveryCharges,
    totalAmount
  } = calculateCartTotals(cartItems);

  const formattedAddressParts = [
    formData.houseNumber.trim(),
    formData.streetArea.trim(),
    formData.city.trim(),
    formData.state.trim()
  ].filter(Boolean);

  const hasAddressInput =
    formattedAddressParts.length > 0 ||
    formData.pinCode.trim().length > 0 ||
    formData.fullName.trim().length > 0;

  const formattedAddress = formattedAddressParts.join(', ') +
    (formData.pinCode.trim() ? ` - ${formData.pinCode.trim()}` : '');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    setIsSubmitting(true);

    try {
      const orderData = {
        customer: formData,
        items: cartItems.map((item) => ({
          ...item,
          unitPrice: getItemUnitPrice(item)
        })),
        totalItems: totalItemsCount,
        subtotal: Number(subtotalAmount.toFixed(2)),
        deliveryCharges: Number(deliveryCharges.toFixed(2)),
        totalAmount: Number(totalAmount.toFixed(2)),
        deliveryAddress: formattedAddress,
        paymentMethod: formData.paymentMethod,
        orderedAt: new Date().toISOString()
      };
      localStorage.setItem('ndc_last_order', JSON.stringify(orderData));
      localStorage.removeItem('ndc_cart');
      localStorage.setItem('ndc_cart_count', '0');
      window.dispatchEvent(new Event('cartUpdated'));
    } catch (err) {
      console.error('Error placing order:', err);
    }

    setTimeout(() => {
      window.location.href = '/thankyou';
    }, 300);
  };

  return (
    <div className="page-checkout">
      {/* HEADER / NAVBAR */}
      <div id="header">
        <div className="header-container">
          <div className="header-left">
            <img className="logo" src="/about-images/NDC-logo-Eng 1.png" alt="NDC Logo" />
            <div className="breadcrumb">
              <a href="/">Home</a> <span>&gt;</span>
              <a href="/cart">Shopping Cart</a> <span>&gt;</span>
              <span className="current">Checkout</span>
            </div>
          </div>

          <div className="header-right">
            <div className="nevbar">
              <a href="/">Home</a>
              <a href="/about">Our Story</a>
              <a href="/fabric" className="dropdown-link">
                Our Business <span className="arrow"><img src="/cart-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span>
              </a>
              <a href="/invester">Investors</a>
              <a href="/careers">Careers</a>
              <div className="media-dropdown-wrapper">
                <a href="/news" className="dropdown-link">
                  Media <span className="arrow"><img src="/cart-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span>
                </a>
                <div className="media-dropdown-menu">
                  <a href="/news" className="media-dropdown-item">News &amp; Updates</a>
                  <a href="/blog" className="media-dropdown-item">Blogs</a>
                  <a href="/detail" className="media-dropdown-item">Detail</a>
                </div>
              </div>
              <a href="/contact" className="btn-contact">Contact Us</a>
              <a href="/cart" className="cart-link" title="Shopping Cart" aria-label="Shopping Cart">
                <img
                  src="/cart-images/cart2.png"
                  alt="Shopping Cart"
                  className="cart-icon"
                  onError={(e) => { e.currentTarget.src = '/cart2.png'; }}
                />
                <span className="cart-count-badge">{totalItemsCount}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div id="content" className="checkout-page-content">
        <div className="checkout-header-title-wrap">
          <h1 className="checkout-main-heading">Checkout</h1>
          <p className="checkout-subheading">
            Enter your contact and delivery address details below to complete your order.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="checkout-empty-card">
            <div className="empty-cart-icon-wrap">
              <img
                src="/cart-images/cart2.png"
                alt="Empty Cart"
                className="empty-cart-img"
                onError={(e) => { e.currentTarget.src = '/cart2.png'; }}
              />
            </div>
            <h2 className="empty-cart-title">No Items to Checkout</h2>
            <p className="empty-cart-desc">
              Your cart is currently empty. Add products to your cart before proceeding to checkout.
            </p>
            <a href="/fabric" className="btn-continue-shopping">
              <span>Browse Products</span>
              <span className="corner-triangle"></span>
            </a>
          </div>
        ) : (
          <div className="checkout-layout-grid">
            {/* LEFT COLUMN: ADDRESS & CONTACT DETAILS FORM */}
            <div className="checkout-form-card">
              <h2 className="checkout-section-title">Delivery &amp; Contact Information</h2>
              <p className="checkout-section-desc">
                Please provide accurate details so our team can process and deliver your order smoothly.
              </p>

              <form className="checkout-form" onSubmit={handlePlaceOrder}>
                <div className="checkout-form-group">
                  <label htmlFor="fullName">Full Name <span className="required-star">*</span></label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="checkout-form-row two-col">
                  <div className="checkout-form-group">
                    <label htmlFor="mobileNumber">Mobile Number <span className="required-star">*</span></label>
                    <input
                      type="tel"
                      id="mobileNumber"
                      name="mobileNumber"
                      placeholder="e.g. +968 9123 4567"
                      value={formData.mobileNumber}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="checkout-form-group">
                    <label htmlFor="email">Email Address <span className="required-star">*</span></label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="checkout-divider"></div>
                <h3 className="checkout-subsection-title">Shipping Address</h3>

                <div className="checkout-form-row two-col">
                  <div className="checkout-form-group">
                    <label htmlFor="houseNumber">House/Flat Number <span className="required-star">*</span></label>
                    <input
                      type="text"
                      id="houseNumber"
                      name="houseNumber"
                      placeholder="e.g. Flat 12, Building 4"
                      value={formData.houseNumber}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="checkout-form-group">
                    <label htmlFor="streetArea">Street/Area <span className="required-star">*</span></label>
                    <input
                      type="text"
                      id="streetArea"
                      name="streetArea"
                      placeholder="e.g. Al Khuwair Street, Way 3502"
                      value={formData.streetArea}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="checkout-form-row three-col">
                  <div className="checkout-form-group">
                    <label htmlFor="city">City <span className="required-star">*</span></label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      placeholder="Enter city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="checkout-form-group">
                    <label htmlFor="state">State <span className="required-star">*</span></label>
                    <input
                      type="text"
                      id="state"
                      name="state"
                      placeholder="Enter state / governorate"
                      value={formData.state}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="checkout-form-group">
                    <label htmlFor="pinCode">PIN Code <span className="required-star">*</span></label>
                    <input
                      type="text"
                      id="pinCode"
                      name="pinCode"
                      placeholder="Enter PIN / postal code"
                      value={formData.pinCode}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="checkout-divider"></div>
                <h3 className="checkout-subsection-title">Payment Method</h3>

                <div className="payment-methods-list">
                  {PAYMENT_METHODS.map((method) => (
                    <label
                      key={method.id}
                      className={`payment-option-card ${formData.paymentMethod === method.value ? 'selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.value}
                        checked={formData.paymentMethod === method.value}
                        onChange={handleChange}
                      />
                      <div className="payment-option-content">
                        <span className="payment-option-title">{method.value}</span>
                        <span className="payment-option-desc">{method.desc}</span>
                      </div>
                    </label>
                  ))}
                </div>

                <div className="checkout-form-actions">
                  <a href="/cart" className="btn-back-to-cart">
                    &larr; Back to Cart
                  </a>
                  <button type="submit" className="btn-place-order" disabled={isSubmitting}>
                    <span>{isSubmitting ? 'Processing Order...' : 'Place Order'}</span>
                    <span className="corner-triangle"></span>
                  </button>
                </div>
              </form>
            </div>

            {/* RIGHT COLUMN: ORDER SUMMARY */}
            <div className="checkout-summary-section">
              <div className="checkout-summary-card">
                <h2 className="summary-title">Order Summary</h2>

                <div className="checkout-items-preview">
                  {cartItems.map((item) => {
                    const qty = item.quantity || 1;
                    const unitPrice = getItemUnitPrice(item);
                    const linePrice = unitPrice * qty;
                    return (
                      <div className="checkout-item-mini" key={item.id}>
                        <div className="checkout-mini-img-wrap">
                          <img
                            src={item.image || '/fabric-images/fabricImg1.png'}
                            alt={item.name}
                            className="checkout-mini-img"
                            onError={(e) => { e.currentTarget.src = '/fabric-images/fabricImg1.png'; }}
                          />
                        </div>
                        <div className="checkout-mini-info">
                          <p className="checkout-mini-name">{item.name}</p>
                          {item.pack && <span className="checkout-mini-pack">{item.pack}</span>}
                          <div className="checkout-mini-meta">
                            <span className="checkout-mini-qty">Quantity: {qty}</span>
                            <span className="checkout-mini-price">₹{linePrice.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="checkout-summary-totals">
                  <div className="summary-row">
                    <span>Price ({totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'})</span>
                    <span className="summary-val">₹{subtotalAmount.toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Delivery Charges</span>
                    <span className="summary-val delivery-val">
                      {deliveryCharges === 0 ? 'Free' : `₹${deliveryCharges.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="summary-row total-amount-row">
                    <span>Total Amount</span>
                    <span className="summary-val total-amount-val">₹{totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                <div className="summary-detail-box">
                  <div className="summary-detail-item">
                    <span className="summary-detail-label">Selected Delivery Address</span>
                    {hasAddressInput ? (
                      <p className="summary-detail-value">
                        {formData.fullName && <strong>{formData.fullName}<br /></strong>}
                        {formattedAddress || 'Address details incomplete'}
                        {formData.mobileNumber && <><br />Mobile: {formData.mobileNumber}</>}
                      </p>
                    ) : (
                      <p className="summary-detail-placeholder">
                        Fill in your delivery address to preview it here.
                      </p>
                    )}
                  </div>

                  <div className="summary-detail-item">
                    <span className="summary-detail-label">Selected Payment Method</span>
                    <p className="summary-detail-value payment-badge-text">{formData.paymentMethod}</p>
                  </div>
                </div>

                <div className="cart-trust-badges">
                  <div className="trust-badge-item">
                    <span className="badge-bullet">✔</span>
                    <span>100% Genuine National Detergent Company Products</span>
                  </div>
                  <div className="trust-badge-item">
                    <span className="badge-bullet">✔</span>
                    <span>ISO 9001 &amp; Quality Management Certified</span>
                  </div>
                  <div className="trust-badge-item">
                    <span className="badge-bullet">✔</span>
                    <span>Fast Dispatch &amp; Reliable Delivery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SIGNUP / FOOTER SECTION */}
      <div className="signup-footer-section">
        <h2 className="footer-title">Let&apos;s keep the conversation going.<br />We&apos;re just a tap away.</h2>

        <div className="footer-content">
          <div className="footer-logo-col">
            <img className="moonlogo" src="/home-images/moonlogo.png" alt="Moon Logo" />
          </div>

          <div className="footer-links-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/about">Our Story</a></li>
              <li><a href="/fabric">Our Business</a></li>
              <li><a href="/invester">Investors</a></li>
              <li><a href="/careers">Careers</a></li>
              <li><a href="/news">Media</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </div>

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

        <div className="footer-bottom-line">
          <span className="copyright">2025 &copy; ndcoman.com</span>
          <span className="agency-credit">Website Agency Tonic Worldwide</span>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
