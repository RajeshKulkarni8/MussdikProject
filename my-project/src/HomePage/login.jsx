import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Phone, Mail, MapPin, Check, Filter, Search, Star } from 'lucide-react';

const RajEnterprisesApp = () => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  const products = [
    {
      id: 1,
      name: 'Medical Cotton Fabric',
      price: 450,
      category: 'Cotton',
      badge: 'Bestseller',
      icon: '🏥',
      description: '100% pure cotton, breathable and hypoallergenic. Perfect for medical garments and patient comfort.',
      rating: 4.8
    },
    {
      id: 2,
      name: 'Scrub Fabric',
      price: 380,
      category: 'Polyester',
      badge: 'Popular',
      icon: '👔',
      description: 'Durable polyester-cotton blend for scrubs and uniforms. Easy care and long-lasting material.',
      rating: 4.7
    },
    {
      id: 3,
      name: 'Lab Coat Fabric',
      price: 520,
      category: 'Premium',
      badge: 'Premium',
      icon: '🧪',
      description: 'Premium white fabric with stain resistance technology. Ideal for laboratory and clinical coats.',
      rating: 4.9
    },
    {
      id: 4,
      name: 'Hospital Bedding',
      price: 350,
      category: 'Cotton',
      badge: 'New',
      icon: '🛏️',
      description: 'High-quality, antimicrobial fabric for hospital beds. Soft, durable, and easy to maintain.',
      rating: 4.6
    },
    {
      id: 5,
      name: 'Surgical Gown Fabric',
      price: 680,
      category: 'Premium',
      badge: 'Certified',
      icon: '🦺',
      description: 'Medical-grade fabric with superior fluid resistance. Sterile, safe, and comfortable.',
      rating: 5.0
    },
    {
      id: 6,
      name: 'Mask Fabric',
      price: 290,
      category: 'Cotton',
      badge: 'Essential',
      icon: '😷',
      description: 'Multi-layer protective fabric with excellent filtration. Breathable and comfortable for extended wear.',
      rating: 4.5
    },
    {
      id: 7,
      name: 'Patient Gown Fabric',
      price: 420,
      category: 'Cotton',
      badge: 'Comfort',
      icon: '👗',
      description: 'Soft, breathable fabric designed for patient comfort. Easy to wash and maintain.',
      rating: 4.7
    },
    {
      id: 8,
      name: 'Surgical Drape Fabric',
      price: 550,
      category: 'Premium',
      badge: 'Sterile',
      icon: '🩺',
      description: 'Sterile, fluid-resistant material for surgical procedures. Medical-grade quality assured.',
      rating: 4.8
    }
  ];

  const categories = ['All', 'Cotton', 'Polyester', 'Premium'];

  const testimonials = [
    {
      name: 'Dr. Sharma',
      hospital: 'Apollo Hospital, Mumbai',
      rating: 5,
      text: 'Excellent quality fabrics! We have been ordering from Raj Enterprises for 5 years now.'
    },
    {
      name: 'Nurse Priya',
      hospital: 'Fortis Healthcare',
      rating: 5,
      text: 'Best medical fabric supplier. Always delivers on time with top-notch quality.'
    },
    {
      name: 'Dr. Patel',
      hospital: 'Lilavati Hospital',
      rating: 4,
      text: 'Reliable partner for all our medical textile needs. Highly recommended!'
    }
  ];

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    showNotificationMessage(`${product.name} added to cart!`);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item => 
        item.id === productId 
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const clearCart = () => {
    setCart([]);
    showNotificationMessage('Cart cleared!');
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const showNotificationMessage = (message) => {
    setNotificationMessage(message);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const checkout = () => {
    if (cart.length === 0) return;
    const message = `Order Details:\n${cart.map(item => `${item.name} x${item.quantity} - ₹${item.price * item.quantity}`).join('\n')}\n\nTotal: ₹${getTotalPrice()}`;
    alert(`Thank you for your order!\n\n${message}\n\nOur team will contact you shortly at:\n📞 +91 98765 43210`);
    clearCart();
    setIsCartOpen(false);
  };

  useEffect(() => {
    if (isCartOpen || isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isCartOpen, isMobileMenuOpen]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Notification */}
      {showNotification && (
        <div className="fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in">
          <div className="flex items-center space-x-2">
            <Check size={20} />
            <span className="font-medium">{notificationMessage}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-purple-800 sticky top-0 z-40 shadow-lg">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden text-white"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <div className="flex items-center space-x-2">
                <div className="bg-white bg-opacity-20 backdrop-blur-lg p-2 rounded-xl">
                  <span className="text-2xl">🏥</span>
                </div>
                <span className="text-white text-xl sm:text-2xl font-bold">Raj Enterprises</span>
              </div>
            </div>
            
            <ul className="hidden lg:flex space-x-8">
              <li><a href="#home" className="text-white font-medium hover:text-gray-200 transition">Home</a></li>
              <li><a href="#products" className="text-white font-medium hover:text-gray-200 transition">Products</a></li>
              <li><a href="#features" className="text-white font-medium hover:text-gray-200 transition">Features</a></li>
              <li><a href="#testimonials" className="text-white font-medium hover:text-gray-200 transition">Reviews</a></li>
              <li><a href="#contact" className="text-white font-medium hover:text-gray-200 transition">Contact</a></li>
            </ul>
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className="bg-white text-purple-600 px-4 py-2 rounded-full font-bold flex items-center space-x-2 hover:shadow-lg transition"
            >
              <ShoppingCart size={20} />
              <span className="hidden sm:inline">Cart</span>
              {getTotalItems() > 0 && (
                <span className="bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-white border-opacity-20">
              <ul className="space-y-3">
                <li><a href="#home" onClick={() => setIsMobileMenuOpen(false)} className="block text-white font-medium hover:text-gray-200 transition">Home</a></li>
                <li><a href="#products" onClick={() => setIsMobileMenuOpen(false)} className="block text-white font-medium hover:text-gray-200 transition">Products</a></li>
                <li><a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="block text-white font-medium hover:text-gray-200 transition">Features</a></li>
                <li><a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)} className="block text-white font-medium hover:text-gray-200 transition">Reviews</a></li>
                <li><a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block text-white font-medium hover:text-gray-200 transition">Contact</a></li>
              </ul>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Raj Enterprises Trusted Dealer In Market
          </h1>
          <p className="text-lg sm:text-xl mb-8 opacity-95">
            Your trusted partner for high-quality medical textiles. Serving healthcare professionals with excellence for over 15 years.
          </p>
          <a 
            href="#products"
            className="inline-block bg-white text-purple-600 px-8 py-3 rounded-full font-bold text-lg hover:shadow-xl transition transform hover:scale-105"
          >
            Explore Products
          </a>
        </div>
      </section>

      {/* Stats */}
      <div className="max-w-6xl mx-auto px-4 -mt-12 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">15+</div>
            <div className="text-gray-600 font-semibold mt-2">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">500+</div>
            <div className="text-gray-600 font-semibold mt-2">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">50+</div>
            <div className="text-gray-600 font-semibold mt-2">Product Varieties</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">100%</div>
            <div className="text-gray-600 font-semibold mt-2">Quality Assured</div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <section id="products" className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Premium Collection</h2>
          <p className="text-xl text-gray-600">Browse our extensive range of medical-grade fabrics</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  selectedCategory === category
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="relative">
                <div className="bg-gradient-to-br from-purple-600 to-purple-800 h-48 flex items-center justify-center text-6xl">
                  {product.icon}
                </div>
                <span className="absolute top-3 right-3 bg-white text-purple-600 px-3 py-1 rounded-full text-sm font-bold">
                  {product.badge}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                <div className="flex items-center mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-600">{product.rating}</span>
                </div>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                    ₹{product.price}/m
                  </span>
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-purple-700 transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No products found matching your criteria.</p>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section id="features" className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose Raj Enterprises?</h2>
            <p className="text-xl opacity-90">Your trusted partner in medical textiles</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-white bg-opacity-20 backdrop-blur-lg rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                ✅
              </div>
              <h3 className="text-xl font-bold mb-3">Premium Quality</h3>
              <p className="opacity-90">All our fabrics meet international medical standards with ISO certifications ensuring the highest quality.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-white bg-opacity-20 backdrop-blur-lg rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                🚚
              </div>
              <h3 className="text-xl font-bold mb-3">Fast Delivery</h3>
              <p className="opacity-90">Quick and reliable shipping across India. Delivery within 3-5 business days with tracking support.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-white bg-opacity-20 backdrop-blur-lg rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                💰
              </div>
              <h3 className="text-xl font-bold mb-3">Best Prices</h3>
              <p className="opacity-90">Competitive wholesale pricing with attractive bulk order discounts for hospitals and institutions.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-white bg-opacity-20 backdrop-blur-lg rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                🤝
              </div>
              <h3 className="text-xl font-bold mb-3">Trusted Partner</h3>
              <p className="opacity-90">Serving hospitals, clinics, and medical institutions for over 15 years with 500+ satisfied clients.</p>
            </div>
          </div>
        </div>
        
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600">Trusted by healthcare professionals across India</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
              <div>
                <div className="font-bold text-gray-800">{testimonial.name}</div>
                <div className="text-sm text-gray-600">{testimonial.hospital}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Get In Touch</h2>
          <p className="text-xl text-gray-600">We're here to help with your medical fabric needs</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="text-white" size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Call Us</h3>
            <p className="text-gray-600 leading-relaxed">
              +91 98765 43210<br />
              +91 87654 32109<br />
              Mon-Sat: 9AM - 7PM
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="text-white" size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Email Us</h3>
            <p className="text-gray-600 leading-relaxed">
              info@rajenterprises.com<br />
              sales@rajenterprises.com<br />
              We reply within 24 hours
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="text-white" size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Visit Us</h3>
            <p className="text-gray-600 leading-relaxed">
              123 Textile Market Road<br />
              Mumbai, Maharashtra<br />
              India - 400001
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-3xl mb-4">🏥 Raj Enterprises</div>
          <p className="text-gray-300 mb-2">Premium Medical Fabrics & Textiles Supplier</p>
          <p className="text-gray-300 mb-2">ISO Certified | Trusted by 500+ Healthcare Institutions</p>
          <p className="text-gray-400 mt-6">&copy; 2025 Raj Enterprises. All rights reserved.</p>
        </div>
      </footer>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                  Shopping Cart
                </h2>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={28} />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-600 text-lg">Your cart is empty</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cart.map(item => (
                      <div key={item.id} className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-800">{item.name}</h3>
                            <p className="text-gray-600">₹{item.price}/m</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <X size={20} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                            >
                              -
                            </button>
                            <span className="font-bold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                            >
                              +
                            </button>
                          </div>
                          <span className="font-bold text-lg">₹{item.price * item.quantity}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between text-xl font-bold mb-6">
                      <span>Total:</span>
                      <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                        ₹{getTotalPrice()}
                      </span>
                    </div>
                    <button
                      onClick={checkout}
                      className="w-full bg-gradient-to-r from-purple-600 to-purple-800 text-white py-3 rounded-lg font-bold hover:opacity-90 transition mb-2"
                    >
                      Proceed to Checkout
                    </button>
                    <button
                      onClick={clearCart}
                      className="w-full bg-red-500 text-white py-2 rounded-lg font-medium hover:bg-red-600 transition"
                    >
                      Clear Cart
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
    
  );
};

export default RajEnterprisesApp;