import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';

import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import Bahar from "./pages/bahar";
import Automatic from "./pages/automatic";
import Abaya from "./pages/abaya";
import Ayam from "./pages/ayam";
import BaharGel from "./pages/baharGel";
import Bleach from "./pages/bleach";
import Gentil from "./pages/gentil";
import No1 from "./pages/no1";
import Site from "./pages/site";
import Softener from "./pages/softener";
import Blog from "./pages/blog";
import Careers from "./pages/careers";
import Detail from "./pages/detail";
import Fabric from "./pages/fabric";
import Invester from "./pages/invester";
import Media from "./pages/news";
import NotFound from "./pages/NotFound";
import Thankyou from "./pages/thankyou";
import Cart from "./pages/cart";
import Checkout from "./pages/checkout";


function getCartItems() {
  const saved = localStorage.getItem('ndc_cart');
  if (!saved) return [];
  try {
    const items = JSON.parse(saved);
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
}

// 2. Helper: read selected product name, package, and image from the page
function getProductFromPage() {
  const heading = document.querySelector('.head1') || document.querySelector('.head2');
  const name = heading ? heading.innerText.replace(/\n/g, ' ').trim() : 'Product';

  const packSelect = document.getElementById('packagingSelect');
  let pack = '';
  if (packSelect) {
    const selectedOption = packSelect.options[packSelect.selectedIndex];
    pack = selectedOption ? selectedOption.text : packSelect.value;
  }

  const imgElem = document.querySelector('.baharImg2, .box2-img-wrap img, .baharImg3, .baharimg1');
  const image = imgElem ? imgElem.getAttribute('src') : '/fabric-images/fabricImg1.png';

  return { name, pack, image };
}

function App() {
  const [toast, setToast] = useState('');

  useEffect(() => {
    // 3. Update the cart counter badge in the navbar
    const updateCartBadges = () => {
      const items = getCartItems();
      const count = items.reduce((sum, item) => sum + (item.quantity || 1), 0);

      document.querySelectorAll('.cart-link').forEach((link) => {
        let badge = link.querySelector('.cart-count-badge');
        if (!badge) {
          badge = document.createElement('span');
          badge.className = 'cart-count-badge';
          link.appendChild(badge);
        }
        badge.textContent = count > 99 ? '99+' : count.toString();
      });
    };

    // 4. "Add to Cart" button clicked
    const handleAddToCart = (e) => {
      const btn = e.target.closest('.btn-add-to-cart, .btn-add-to-cart-box2');
      if (!btn) return;

      const product = getProductFromPage();
      const items = getCartItems();

      // Check if same product and package is already in cart
      const existingItem = items.find(
        (item) => item.name === product.name && item.pack === product.pack
      );

      if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
      } else {
        items.push({
          id: Date.now().toString(),
          name: product.name,
          pack: product.pack,
          image: product.image,
          quantity: 1
        });
      }

      // Save updated cart and notify badge
      localStorage.setItem('ndc_cart', JSON.stringify(items));
      const total = items.reduce((sum, item) => sum + (item.quantity || 1), 0);
      localStorage.setItem('ndc_cart_count', total.toString());
      window.dispatchEvent(new Event('cartUpdated'));

      // Show confirmation popup
      const label = product.pack ? `${product.name} (${product.pack})` : product.name;
      setToast(`Added "${label}" to Cart!`);
      setTimeout(() => setToast(''), 3500);
    };

    // 5. Run badge update now and listen for clicks / cart changes
    updateCartBadges();
    window.addEventListener('storage', updateCartBadges);
    window.addEventListener('cartUpdated', updateCartBadges);
    document.addEventListener('click', handleAddToCart);

    return () => {
      document.removeEventListener('click', handleAddToCart);
      window.removeEventListener('storage', updateCartBadges);
      window.removeEventListener('cartUpdated', updateCartBadges);
    };
  }, []);

  return (
    <BrowserRouter>
      {toast && (
        <div className="global-cart-toast">
          <span className="toast-check">✓</span>
          <span className="toast-text">{toast}</span>
          <a href="/cart" className="toast-link">View Cart &rarr;</a>
        </div>
      )}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/bahar" element={<Bahar />} />
        <Route path="/automatic" element={<Automatic />} />
        <Route path="/abaya" element={<Abaya />} />
        <Route path="/ayam" element={<Ayam />} />
        <Route path="/bahargel" element={<BaharGel />} />
        <Route path="/baharGel" element={<BaharGel />} />
        <Route path="/bleach" element={<Bleach />} />
        <Route path="/gentil" element={<Gentil />} />
        <Route path="/no1" element={<No1 />} />
        <Route path="/site" element={<Site />} />
        <Route path="/softener" element={<Softener />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/detail" element={<Detail />} /> 
        <Route path="/fabric" element={<Fabric />} />
        <Route path="/febric" element={<Fabric />} />
        <Route path="/invester" element={<Invester />} />
        <Route path="/news" element={<Media />} />
        <Route path="/media" element={<Blog />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/thankyou" element={<Thankyou />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>  
  );
}

export default App;
