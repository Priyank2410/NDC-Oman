import React, { useState, useEffect } from 'react';
import './cart.css';
import { getItemUnitPrice } from '../utils/pricing';

const Cart = () => {
  
  const [cartItems, setCartItems] = useState([]);

  // 2. Load saved cart items from localStorage when page opens
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ndc_cart');
      if (saved) {
        const items = JSON.parse(saved);
        if (Array.isArray(items)) setCartItems(items);
      }
    } catch (error) {
      console.error('Error reading cart:', error);
    }
  }, []);

  //  updated cart items and update navbar badge count
  const saveCart = (newItems) => {
    setCartItems(newItems);
    localStorage.setItem('ndc_cart', JSON.stringify(newItems));

    let count = 0;
    for (const item of newItems) {
      count += item.quantity || 1;
    }

    localStorage.setItem('ndc_cart_count', count.toString());
    window.dispatchEvent(new Event('cartUpdated'));
  };

  // 4. Increase product quantity by 1
  const increaseQty = (id) => {
    const updated = cartItems.map((item) => {
      if (item.id === id) {
        return { ...item, quantity: (item.quantity || 1) + 1 };
      }
      return item;
    });
    saveCart(updated);
  };

  // 5. Decrease product quantity by 1 (remove item if quantity reaches 0)
  const decreaseQty = (id) => {
    const updated = cartItems
      .map((item) => {
        if (item.id === id) {
          return { ...item, quantity: (item.quantity || 1) - 1 };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);
    saveCart(updated);
  };

  // 6. Remove a single product from the cart
  const removeItem = (id) => {
    const updated = cartItems.filter((item) => item.id !== id);
    saveCart(updated);
  };

  // 7. Clear all products from the cart
  const clearCart = () => {
    if (window.confirm('Are you sure you want to clear your shopping cart?')) {
      saveCart([]);
    }
  };

  // 8. Go to the checkout page when "Buy Now" is clicked
  const handleBuyNow = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    window.location.href = '/checkout';
  };

  // 9. Calculate total quantity, subtotal, delivery charges, and final total
  let totalItemsCount = 0;
  let subtotalAmount = 0;

  for (const item of cartItems) {
    const qty = item.quantity || 1;
    const price = getItemUnitPrice(item);
    totalItemsCount += qty;
    subtotalAmount += price * qty;
  }

  const deliveryCharges = subtotalAmount > 0 && subtotalAmount < 999 ? 50 : 0;
  const totalAmount = subtotalAmount + deliveryCharges;

  return (
    <div className="page-cart">
      {/* 1. TOP HEADER & NAVBAR */}
      <div id="header">
        <div className="header-container">
          <div className="header-left">
            <img className="logo" src="/about-images/NDC-logo-Eng 1.png" alt="NDC Logo" />
            <div className="breadcrumb">
              <a href="/">Home</a> <span>&gt;</span>
              <a href="/fabric">Our Business</a> <span>&gt;</span>
              <span className="current">Shopping Cart</span>
            </div>
          </div>

          <div className="header-right">
            <div className="nevbar">
              <a href="/">Home</a>
              <a href="/about">Our Story</a>
              <a href="/fabric" className="dropdown-link">Our Business <span className="arrow"><img src="/cart-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
              <a href="/invester">Investors</a>
              <a href="/careers">Careers</a>
              <div className="media-dropdown-wrapper">
                <a href="/news" className="dropdown-link">Media <span className="arrow"><img src="/cart-images/header-dropdown.png" alt="Dropdown" className="arrow-icon" /></span></a>
                <div className="media-dropdown-menu">
                  <a href="/news" className="media-dropdown-item">News & Updates</a>
                  <a href="/blog" className="media-dropdown-item">Blogs</a>
                  <a href="/detail" className="media-dropdown-item">Detail</a>
                </div>
              </div>
              <a href="/contact" className="btn-contact">Contact Us</a>
              <a href="/cart" className="cart-link active" title="Shopping Cart" aria-label="Shopping Cart">
                <img src="/cart-images/cart2.png" alt="Shopping Cart" className="cart-icon" onError={(e) => { e.currentTarget.src = '/cart2.png'; }} />
                <span className="cart-count-badge">{totalItemsCount}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div id="content" className="cart-page-content">
        <div className="cart-header-title-wrap">
          <h1 className="cart-main-heading">Shopping Cart</h1>
          <p className="cart-subheading">
            Review your selected products and packages. You can adjust quantities and manage your items.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty-card">
            <div className="empty-cart-icon-wrap">
              <img src="/cart-images/cart2.png" alt="Empty Cart" className="empty-cart-img" onError={(e) => { e.currentTarget.src = '/cart2.png'; }} />
            </div>
            <h2 className="empty-cart-title">Your Cart is Currently Empty</h2>
            <p className="empty-cart-desc">
              You haven&apos;t added any products to your shopping cart yet. Browse our top-quality detergents, fabric softeners, and cleaners to get started.
            </p>
            <a href="/fabric" className="btn-continue-shopping">
              <span>Browse Products</span>
              <span className="corner-triangle"></span>
            </a>
          </div>
        ) : (
          <div className="cart-layout-grid">
            {/* LEFT COLUMN: ITEMS LIST */}
            <div className="cart-items-section">
              <div className="cart-items-header-bar">
                <span className="col-prod">Product & Package</span>
                <span className="col-price">Price</span>
                <span className="col-qty">Quantity</span>
                <span className="col-action">Action</span>
              </div>

              <div className="cart-items-list">
                {cartItems.map((item, index) => {
                  const qty = item.quantity || 1;
                  const unitPrice = getItemUnitPrice(item);
                  const lineTotal = unitPrice * qty;
                  return (
                    <div key={item.id || index} className="cart-item-row">
                      <div className="cart-item-product-info">
                        <img 
                          src={item.image || '/fabric-images/fabricImg1.png'} 
                          alt={item.name} 
                          className="cart-item-thumbnail" 
                          onError={(e) => { e.currentTarget.src = '/fabric-images/fabricImg1.png'; }}
                        />
                        <div className="cart-item-details">
                          <h3 className="cart-item-title">{item.name}</h3>
                          {item.pack && (
                            <div className="cart-item-pack-pill">
                              <span className="pack-label">Packaging:</span> {item.pack}
                            </div>
                          )}
                          <span className="cart-item-unit-price">Unit Price: ₹{unitPrice.toFixed(2)}</span>
                          <span className="cart-item-brand">National Detergent Co. SAOG</span>
                        </div>
                      </div>

                      <div className="cart-item-price-col">
                        <span className="cart-item-line-price">₹{lineTotal.toFixed(2)}</span>
                      </div>

                      <div className="cart-item-qty-control">
                        <button 
                          type="button" 
                          className="qty-btn" 
                          onClick={() => decreaseQty(item.id)}
                          title="Decrease Quantity"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="qty-value">{qty}</span>
                        <button 
                          type="button" 
                          className="qty-btn" 
                          onClick={() => increaseQty(item.id)}
                          title="Increase Quantity"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <div className="cart-item-remove-wrap">
                        <button 
                          type="button" 
                          className="btn-remove-item" 
                          onClick={() => removeItem(item.id)}
                          title="Remove product"
                        >
                          ✕ Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="cart-items-actions-row">
                <a href="/fabric" className="btn-back-to-shop">
                  &larr; Continue Browsing
                </a>
                <div className="cart-action-buttons">
                  <button type="button" className="btn-clear-all" onClick={clearCart}>
                    Clear Cart
                  </button>
                  <button type="button" className="btn-buy-now" onClick={handleBuyNow}>
                    <span>Buy Now</span>
                    <span className="corner-triangle"></span>
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: CART SUMMARY */}
            <div className="cart-summary-section">
              <div className="order-summary-card">
                <h2 className="summary-title">Cart Summary</h2>
                
                <div className="summary-row">
                  <span>Selected Products</span>
                  <span className="summary-val">{cartItems.length} items</span>
                </div>
                <div className="summary-row">
                  <span>Total Quantity (Packs/Cartons)</span>
                  <span className="summary-val">{totalItemsCount}</span>
                </div>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span className="summary-val">₹{subtotalAmount.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Delivery Charges</span>
                  <span className="summary-val delivery-val">
                    {deliveryCharges === 0 ? 'Free' : `₹${deliveryCharges.toFixed(2)}`}
                  </span>
                </div>
                <div className="summary-row highlight total-amount-row">
                  <span>Total Amount</span>
                  <span className="summary-val status-val">₹{totalAmount.toFixed(2)}</span>
                </div>

                <div className="cart-summary-actions" style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <a href="/contact" className="btn-continue-shopping" style={{ width: '100%', boxSizing: 'border-box', textAlign: 'center' }}>
                    <span>Contact Sales</span>
                    <span className="corner-triangle"></span>
                  </a>
                  <a href="/fabric" className="btn-back-to-shop" style={{ textAlign: 'center', display: 'block', padding: '6px' }}>
                    &larr; Continue Shopping
                  </a>
                </div>

                <div className="cart-trust-badges">
                  <div className="trust-badge-item">
                    <span className="badge-bullet">✔</span>
                    <span>100% Genuine National Detergent Company Products</span>
                  </div>
                  <div className="trust-badge-item">
                    <span className="badge-bullet">✔</span>
                    <span>ISO 9001 & Quality Management Certified</span>
                  </div>
                  <div className="trust-badge-item">
                    <span className="badge-bullet">✔</span>
                    <span>Global Export to 40+ International Markets</span>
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

export default Cart;
