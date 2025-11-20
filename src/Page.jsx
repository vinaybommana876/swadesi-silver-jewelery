import React, { useState, useEffect } from 'react';
import { ShoppingBag, X, Menu, Search, Star, Heart, ChevronRight, Instagram, Facebook, Twitter } from 'lucide-react';

// --- Mock Data ---
const PRODUCTS = [
  {
    id: 1,
    name: "The Royal Kundan Haar",
    category: "Kundan",
    price: 125000,
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800",
    description: "A timeless masterpiece featuring uncut diamonds set in 22k gold, inspired by the royal courts of Rajasthan."
  },
  {
    id: 2,
    name: "Emerald Temple Choker",
    category: "Gold",
    price: 85000,
    image: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=800",
    description: "Intricate temple jewelry craftsmanship with deep green emeralds, perfect for the modern bride."
  },
  {
    id: 3,
    name: "Solitaire Diamond String",
    category: "Diamond",
    price: 245000,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
    description: "A delicate string of VVS1 diamonds that radiates elegance and sophistication."
  },
  {
    id: 4,
    name: "Antique Polki Layered Necklace",
    category: "Polki",
    price: 190000,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800",
    description: "Handcrafted layered necklace featuring traditional Polki work with ruby accents."
  },
  {
    id: 5,
    name: "Contemporary Gold Geometric",
    category: "Gold",
    price: 45000,
    image: "https://images.unsplash.com/photo-1602751584552-8ba43d4a3109?auto=format&fit=crop&q=80&w=800",
    description: "Modern geometric design in 18k matte gold, designed for the working woman."
  },
  {
    id: 6,
    name: "Sapphire Statement Piece",
    category: "Diamond",
    price: 310000,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
    description: "A bold statement necklace featuring a large central sapphire surrounded by a halo of diamonds."
  },
  {
    id: 7,
    name: "Ruby Floral Pendant",
    category: "Gold",
    price: 65000,
    image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&q=80&w=800",
    description: "Delicate floral motifs crafted in gold with ruby studs."
  },
  {
    id: 8,
    name: "Bridal Jadau Set",
    category: "Kundan",
    price: 550000,
    image: "https://images.unsplash.com/photo-1589128771229-60705d69551e?auto=format&fit=crop&q=80&w=800",
    description: "The ultimate bridal luxury. A heavy Jadau set that commands attention."
  }
];

const CATEGORIES = ["All", "Gold", "Diamond", "Kundan", "Polki"];

// --- Components ---

const Navbar = ({ cartCount, toggleCart }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Menu className={`cursor-pointer ${scrolled ? 'text-gray-800' : 'text-gray-800 md:text-white'}`} />
          <Search className={`cursor-pointer hidden md:block ${scrolled ? 'text-gray-800' : 'text-white'}`} />
        </div>
        
        <div className="text-center">
          <h1 className={`text-2xl md:text-3xl font-serif tracking-widest font-bold ${scrolled ? 'text-amber-800' : 'text-amber-600 md:text-white'}`}>
            SVADEZI
          </h1>
          <p className={`text-[10px] tracking-[0.3em] uppercase ${scrolled ? 'text-gray-500' : 'text-gray-600 md:text-gray-200'}`}>
            Jewellery Luxury
          </p>
        </div>

        <div className="flex items-center space-x-6">
          <Heart className={`cursor-pointer hidden md:block ${scrolled ? 'text-gray-800' : 'text-white'}`} />
          <div className="relative cursor-pointer" onClick={toggleCart}>
            <ShoppingBag className={`${scrolled ? 'text-gray-800' : 'text-gray-800 md:text-white'}`} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <div className="relative h-screen w-full overflow-hidden">
    <img 
      src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=2070" 
      alt="Luxury Jewellery Model" 
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-black/40" />
    <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">
      <p className="text-sm md:text-lg tracking-[0.4em] uppercase mb-4 animate-fade-in-up">The Royal Collection</p>
      <h2 className="text-5xl md:text-7xl font-serif mb-6 leading-tight animate-fade-in-up delay-100">
        Elegance Crafted <br /> in Eternity
      </h2>
      <button className="mt-8 px-8 py-3 border border-white hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-widest text-sm">
        Explore Designs
      </button>
    </div>
  </div>
);

const ProductCard = ({ product, openModal }) => (
  <div className="group relative cursor-pointer" onClick={() => openModal(product)}>
    <div className="relative overflow-hidden aspect-[4/5] bg-gray-100">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <button className="bg-white text-black px-6 py-2 text-xs uppercase tracking-wider hover:bg-amber-600 hover:text-white transition-colors">
          Quick View
        </button>
      </div>
    </div>
    <div className="mt-4 text-center">
      <p className="text-amber-700 text-xs uppercase tracking-widest mb-1">{product.category}</p>
      <h3 className="text-gray-900 font-serif text-lg group-hover:text-amber-700 transition-colors">{product.name}</h3>
      <p className="text-gray-600 mt-1">₹{product.price.toLocaleString()}</p>
    </div>
  </div>
);

const Cart = ({ isOpen, closeCart, cartItems, removeFromCart }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-50" onClick={closeCart} />}
      <div className={`fixed top-0 right-0 h-full w-full md:w-96 bg-white z-[60] shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <h2 className="text-2xl font-serif text-gray-800">Your Cart</h2>
            <button onClick={closeCart}><X className="text-gray-500 hover:text-red-500" /></button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-6">
            {cartItems.length === 0 ? (
              <div className="text-center text-gray-500 mt-20">
                <ShoppingBag className="mx-auto h-12 w-12 mb-4 opacity-20" />
                <p>Your cart is empty</p>
              </div>
            ) : (
              cartItems.map((item, index) => (
                <div key={`${item.id}-${index}`} className="flex gap-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover bg-gray-100" />
                  <div className="flex-1">
                    <h3 className="text-sm font-serif font-medium">{item.name}</h3>
                    <p className="text-amber-700 text-sm mt-1">₹{item.price.toLocaleString()}</p>
                    <button 
                      onClick={() => removeFromCart(index)}
                      className="text-xs text-gray-400 hover:text-red-500 mt-2 underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="border-t pt-6 mt-4">
            <div className="flex justify-between text-lg font-serif mb-6">
              <span>Total</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
            <button className="w-full bg-gray-900 text-white py-4 uppercase tracking-widest text-xs hover:bg-amber-700 transition-colors">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

const ProductModal = ({ product, isOpen, onClose, addToCart }) => {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto relative flex flex-col md:flex-row shadow-2xl animate-fade-in">
        <button onClick={onClose} className="absolute top-4 right-4 z-10 bg-white rounded-full p-1 shadow-md hover:bg-gray-100">
          <X size={20} />
        </button>
        
        <div className="w-full md:w-1/2 h-64 md:h-auto">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>
        
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <span className="text-amber-600 tracking-widest text-xs uppercase font-bold mb-2">{product.category} Collection</span>
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">{product.name}</h2>
          <div className="flex items-center space-x-1 text-amber-500 mb-6">
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <span className="text-gray-400 text-xs ml-2">(12 Reviews)</span>
          </div>
          
          <p className="text-gray-600 leading-relaxed mb-8 text-sm md:text-base">
            {product.description} Crafted with precision by India's finest artisans. 
            Includes a certificate of authenticity and a lifetime warranty on craftsmanship.
          </p>
          
          <p className="text-2xl font-light text-gray-900 mb-8">₹{product.price.toLocaleString()}</p>
          
          <div className="flex space-x-4">
            <button 
              onClick={() => { addToCart(product); onClose(); }}
              className="flex-1 bg-gray-900 text-white py-4 uppercase tracking-widest text-xs hover:bg-amber-700 transition-colors"
            >
              Add to Cart
            </button>
            <button className="p-4 border border-gray-300 hover:border-red-400 hover:text-red-500 transition-colors">
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-gray-900 text-white pt-20 pb-10">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-serif tracking-widest mb-6 text-amber-500">SVADEZI</h3>
          <p className="text-gray-400 text-sm leading-loose">
            Celebrating the heritage of Indian craftsmanship with a modern touch. 
            Every piece tells a story of royalty, elegance, and timeless beauty.
          </p>
        </div>
        
        <div>
          <h4 className="text-sm uppercase tracking-widest mb-6 font-bold">Collections</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="hover:text-amber-500 cursor-pointer">Bridal Wear</li>
            <li className="hover:text-amber-500 cursor-pointer">Polki Heritage</li>
            <li className="hover:text-amber-500 cursor-pointer">Diamond Solitaires</li>
            <li className="hover:text-amber-500 cursor-pointer">Gold Coins</li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-sm uppercase tracking-widest mb-6 font-bold">Support</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="hover:text-amber-500 cursor-pointer">Care Guide</li>
            <li className="hover:text-amber-500 cursor-pointer">Shipping & Returns</li>
            <li className="hover:text-amber-500 cursor-pointer">Certifications</li>
            <li className="hover:text-amber-500 cursor-pointer">Contact Us</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest mb-6 font-bold">Newsletter</h4>
          <p className="text-gray-400 text-xs mb-4">Subscribe for exclusive drops.</p>
          <div className="flex border-b border-gray-700 pb-2">
            <input type="email" placeholder="Your email" className="bg-transparent w-full outline-none text-sm" />
            <button className="text-amber-500 uppercase text-xs">Join</button>
          </div>
          <div className="flex space-x-6 mt-8 text-gray-400">
            <Instagram size={20} className="hover:text-white cursor-pointer" />
            <Facebook size={20} className="hover:text-white cursor-pointer" />
            <Twitter size={20} className="hover:text-white cursor-pointer" />
          </div>
        </div>
      </div>
      
      <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-600 tracking-wider">
        © 2025 SVADEZI JEWELLERY. ALL RIGHTS RESERVED.
      </div>
    </div>
  </footer>
);

// --- Main App Component ---

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProduct, setActiveProduct] = useState(null);
  const [notification, setNotification] = useState(null);

  const addToCart = (product) => {
    setCart([...cart, product]);
    setNotification(`${product.name} added to bag`);
    setTimeout(() => setNotification(null), 3000);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const filteredProducts = selectedCategory === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="font-sans bg-white text-gray-900 min-h-screen selection:bg-amber-100">
      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-24 right-6 bg-gray-900 text-white px-6 py-3 text-sm shadow-lg z-[80] animate-fade-in">
          {notification}
        </div>
      )}

      <Navbar cartCount={cart.length} toggleCart={() => setIsCartOpen(true)} />
      <Cart 
        isOpen={isCartOpen} 
        closeCart={() => setIsCartOpen(false)} 
        cartItems={cart} 
        removeFromCart={removeFromCart} 
      />
      
      <Hero />

      {/* Collections Section */}
      <section className="py-20 container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-amber-600 text-xs tracking-[0.3em] uppercase font-bold block mb-3">Our Collection</span>
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900">Curated Necklaces</h2>
          <div className="w-24 h-0.5 bg-amber-600 mx-auto mt-6"></div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 text-xs uppercase tracking-widest transition-all border ${
                selectedCategory === cat 
                  ? 'bg-gray-900 text-white border-gray-900' 
                  : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              openModal={setActiveProduct} 
            />
          ))}
        </div>
      </section>

      {/* Banner Section */}
      <section className="py-20 bg-amber-50">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2 mb-10 md:mb-0 pr-0 md:pr-12">
            <img 
              src="https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&q=80&w=1000" 
              alt="Artisan work" 
              className="w-full shadow-xl"
            />
          </div>
          <div className="w-full md:w-1/2 text-center md:text-left pl-0 md:pl-12">
            <h2 className="text-4xl font-serif mb-6">The Art of Svadezi</h2>
            <p className="text-gray-600 leading-loose mb-8">
              Our jewellery is not just an accessory; it is a piece of history. 
              Svadezi brings you the finest craftsmanship from the heart of India, 
              blending ancient techniques with contemporary aesthetics to create 
              necklaces that become family heirlooms.
            </p>
            <div className="flex items-center justify-center md:justify-start text-amber-700 font-serif italic cursor-pointer hover:tracking-wide transition-all">
              <span>Read our story</span>
              <ChevronRight size={16} className="ml-2" />
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Product Modal */}
      <ProductModal 
        product={activeProduct} 
        isOpen={!!activeProduct} 
        onClose={() => setActiveProduct(null)} 
        addToCart={addToCart}
      />
    </div>
  );
}