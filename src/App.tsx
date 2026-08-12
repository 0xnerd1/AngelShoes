import React, { useState, useEffect } from 'react';
import { Product, Order, User, CartItem, Address, Review } from './types';
import { INITIAL_PRODUCTS, INITIAL_ORDERS } from './data';

// Component imports
import Header from './components/Header';
import Footer from './components/Footer';
import BreadcrumbsNav from './components/BreadcrumbsNav';
import ProductModal from './components/ProductModal';
import AdminSidebar from './components/AdminSidebar';

// View imports
import HomeView from './components/views/HomeView';
import ShopView from './components/views/ShopView';
import ProductDetailView from './components/views/ProductDetailView';
import CartView from './components/views/CartView';
import CheckoutView from './components/views/CheckoutView';
import TrackView from './components/views/TrackView';
import AboutView from './components/views/AboutView';
import ContactView from './components/views/ContactView';
import WishlistView from './components/views/WishlistView';
import LoginView from './components/views/LoginView';
import AdminLoginView from './components/views/AdminLoginView';
import ProfileView from './components/views/ProfileView';
import AdminView from './components/views/AdminView';
import PrivacyView from './components/views/PrivacyView';
import TermsView from './components/views/TermsView';

// Standard mock users list
const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    name: 'Hassan Khan',
    email: 'customer@angelshoes.com',
    role: 'customer',
    password: 'customer123'
  },
  {
    id: 'user-admin-1',
    name: 'Admin Concierge',
    email: 'admin@angelshoes.com',
    role: 'admin',
    password: 'admin123'
  },
  {
    id: 'user-admin-2',
    name: 'Executive Admin',
    email: 'jerromemonsiger@gmail.com',
    role: 'admin',
    password: 'admin123'
  }
];

export default function App() {
  // CORE STORAGE STATES (Synced with LocalStorage)
  const [products, setProducts] = useState<Product[]>(() => {
    const local = localStorage.getItem('angel_products');
    if (local) {
      try {
        const parsed = JSON.parse(local) as Product[];
        const hasEmojis = parsed.some(p => !p.imageUrl.startsWith('http') && p.imageUrl.trim().length < 10);
        if (hasEmojis || parsed.length < INITIAL_PRODUCTS.length) {
          localStorage.removeItem('angel_products');
          return INITIAL_PRODUCTS;
        }
        return parsed;
      } catch (e) {
        return INITIAL_PRODUCTS;
      }
    }
    return INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const local = localStorage.getItem('angel_orders');
    return local ? JSON.parse(local) : INITIAL_ORDERS;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const local = localStorage.getItem('angel_users');
    return local ? JSON.parse(local) : MOCK_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const local = localStorage.getItem('angel_current_user');
    return local ? JSON.parse(local) : null;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const activeId = currentUser ? currentUser.id : 'guest';
    const local = localStorage.getItem(`angel_cart_${activeId}`);
    return local ? JSON.parse(local) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const activeId = currentUser ? currentUser.id : 'guest';
    const local = localStorage.getItem(`angel_wishlist_${activeId}`);
    return local ? JSON.parse(local) : [];
  });

  // THEME MODE STATE (Dark vs Light mode)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const local = localStorage.getItem('angel_theme');
    return local ? local === 'dark' : false; // Default to clean light mode
  });

  useEffect(() => {
    localStorage.setItem('angel_theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  // NAVIGATION & VIEW STATE
  const [currentPage, setCurrentPage] = useState<string>('home'); // e.g. 'home', 'shop', 'about', 'contact', 'cart', 'checkout', 'wishlist', 'login', 'admin-login', 'profile', 'admin', 'detail-<productId>'
  const [adminTab, setAdminTab] = useState<string>('overview'); // inside Admin: 'overview', 'products', 'orders', 'customers', 'reports', 'settings'

  // MODAL & POPUP STATES
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // SEARCH & CATEGORY SYNC
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // DISCOUNTS & PROMO CODES STATE
  const [couponDiscount, setCouponDiscount] = useState<number>(0); // fraction: e.g. 0.15 for 15% discount
  const [coupons, setCoupons] = useState<{ code: string; discount: number }[]>(() => {
    const local = localStorage.getItem('angel_coupons');
    return local ? JSON.parse(local) : [
      { code: 'ANGEL15', discount: 0.15 },
      { code: 'COMFORT10', discount: 0.10 }
    ];
  });

  // NOTIFICATION TOAST POPUPS SYSTEM
  const [notifications, setNotifications] = useState<{ id: string; message: string; type: 'success' | 'error' | 'info' }[]>([]);

  // LocalStorage Persist Triggers
  useEffect(() => {
    localStorage.setItem('angel_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('angel_coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('angel_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('angel_users', JSON.stringify(users));
  }, [users]);

  // User-scoped Cart Persistence
  useEffect(() => {
    const activeId = currentUser ? currentUser.id : 'guest';
    localStorage.setItem(`angel_cart_${activeId}`, JSON.stringify(cart));
  }, [cart, currentUser]);

  // User-scoped Wishlist Persistence
  useEffect(() => {
    const activeId = currentUser ? currentUser.id : 'guest';
    localStorage.setItem(`angel_wishlist_${activeId}`, JSON.stringify(wishlist));
  }, [wishlist, currentUser]);

  // Session Switch Trigger on User Change
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('angel_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('angel_current_user');
    }

    const activeId = currentUser ? currentUser.id : 'guest';
    const savedCart = localStorage.getItem(`angel_cart_${activeId}`);
    setCart(savedCart ? JSON.parse(savedCart) : []);

    const savedWishlist = localStorage.getItem(`angel_wishlist_${activeId}`);
    setWishlist(savedWishlist ? JSON.parse(savedWishlist) : []);
  }, [currentUser]);

  // SCROLL-TO-TOP trigger on page navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // URL ROUTING LISTENER FOR DIRECT /admin OR #admin ACCESS
  useEffect(() => {
    const handleLocationSync = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path.includes('/admin') || hash.includes('admin')) {
        if (currentUser && currentUser.role === 'admin') {
          setCurrentPage('admin');
        } else {
          setCurrentPage('admin-login');
        }
      }
    };

    handleLocationSync();
    window.addEventListener('popstate', handleLocationSync);
    window.addEventListener('hashchange', handleLocationSync);
    return () => {
      window.removeEventListener('popstate', handleLocationSync);
      window.removeEventListener('hashchange', handleLocationSync);
    };
  }, [currentUser]);

  useEffect(() => {
    if (currentPage === 'admin' || currentPage === 'admin-login') {
      if (window.location.pathname !== '/admin' && !window.location.hash.includes('admin')) {
        try {
          window.history.pushState({}, '', '/admin');
        } catch (e) {
          window.location.hash = 'admin';
        }
      }
    }
  }, [currentPage]);

  // NOTIFICATION UTILITY
  const showNotification = (message: string, type: 'success' | 'error' | 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    setNotifications((prev) => [...prev, { id, message, type }]);
    
    // Automatically dismiss after 4 seconds
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 4000);
  };

  // ADD TO CART TRIGGER (merges duplicate selections properly)
  const handleAddToCart = (productId: string, size: number, color: string, quantity: number = 1) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    if (product.stockQuantity < quantity) {
      showNotification(`Insufficient stock! Only ${product.stockQuantity} remaining.`, 'error');
      return;
    }

    setCart((prevCart) => {
      const idx = prevCart.findIndex(
        (item) => item.productId === productId && item.size === size && item.color === color
      );

      if (idx > -1) {
        // Exists, update quantity
        const newCart = [...prevCart];
        newCart[idx].quantity += quantity;
        return newCart;
      } else {
        // Add new selection
        return [...prevCart, { productId, size, color, quantity }];
      }
    });

    showNotification(`"${product.name}" (Size ${size}, ${color}) added to your bag.`, 'success');
  };

  // UPDATE CART QUANTITY
  const handleUpdateQuantity = (productId: string, size: number, color: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId, size, color);
      return;
    }

    const product = products.find((p) => p.id === productId);
    if (!product) return;

    if (product.stockQuantity < quantity) {
      showNotification(`Only ${product.stockQuantity} shoes in stock for this style.`, 'error');
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.productId === productId && item.size === size && item.color === color
          ? { ...item, quantity }
          : item
      )
    );
  };

  // REMOVE FROM CART
  const handleRemoveFromCart = (productId: string, size: number, color: string) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) => !(item.productId === productId && item.size === size && item.color === color)
      )
    );
    showNotification('Item removed from your shopping bag.', 'info');
  };

  // TOGGLE WISHLIST Heart Icon
  const handleWishlistToggle = (productId: string) => {
    setWishlist((prevWish) => {
      if (prevWish.includes(productId)) {
        showNotification('Item removed from your wishlist.', 'info');
        return prevWish.filter((id) => id !== productId);
      } else {
        showNotification('Item bookmarked in your wishlist.', 'success');
        return [...prevWish, productId];
      }
    });
  };

  // REVIEWS: INSERT USER REVIEW IN REAL-TIME
  const handleAddReview = (productId: string, newReview: Review) => {
    setProducts((prevProds) =>
      prevProds.map((p) => {
        if (p.id === productId) {
          const updatedReviews = [newReview, ...p.reviews];
          // Recalculate average rating
          const avgRating =
            updatedReviews.reduce((acc, r) => acc + r.rating, 0) / updatedReviews.length;
          return {
            ...p,
            reviews: updatedReviews,
            rating: avgRating
          };
        }
        return p;
      })
    );
    showNotification('Thank you for sharing your comfort review!', 'success');
  };

  // APPLY COUPON CODES
  const handleApplyCoupon = (code: string): boolean => {
    const formatted = code.trim().toUpperCase();
    const coupon = coupons.find((c) => c.code === formatted);
    if (coupon) {
      setCouponDiscount(coupon.discount);
      return true;
    }
    return false;
  };

  const handleAddCoupon = (coupon: { code: string; discount: number }) => {
    setCoupons((prev) => [...prev.filter((c) => c.code !== coupon.code), coupon]);
  };

  const handleDeleteCoupon = (code: string) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
  };

  const handleResetSandbox = () => {
    localStorage.clear();
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setUsers(MOCK_USERS);
    setCart([]);
    setWishlist([]);
    setCoupons([
      { code: 'ANGEL15', discount: 0.15 },
      { code: 'COMFORT10', discount: 0.10 }
    ]);
    setCurrentUser(null);
    setCurrentPage('home');
    showNotification('System Sandbox database successfully re-initialized.', 'success');
  };

  // COMPLETE SECURE CHECKOUT (STRIPE SIMULATED GATEWAY)
  const handlePlaceOrder = (shippingAddress: Address, paymentDetails: any) => {
    // Generate new order number
    const orderId = 'ORD-' + Math.floor(10000 + Math.random() * 90000) + '-AS';
    
    // Deduct stock levels for items ordered
    const updatedProducts = products.map((prod) => {
      const cartItemsForProduct = cart.filter((item) => item.productId === prod.id);
      const totalOrdered = cartItemsForProduct.reduce((acc, item) => acc + item.quantity, 0);
      return {
        ...prod,
        stockQuantity: Math.max(0, prod.stockQuantity - totalOrdered)
      };
    });

    setProducts(updatedProducts);

    // Format order items lists
    const orderItems = cart.map((item) => {
      const prod = products.find((p) => p.id === item.productId);
      return {
        productId: item.productId,
        productName: prod ? prod.name : 'Unknown Footwear',
        quantity: item.quantity,
        price: prod ? prod.price : 0,
        size: item.size,
        color: item.color,
        imageUrl: prod ? prod.imageUrl : '👟'
      };
    });

    const totalAmount = orderItems.reduce((acc, it) => acc + it.price * it.quantity, 0) * (1 - couponDiscount);
    const finalBill = totalAmount + (totalAmount > 100 ? 0 : 9.99) + totalAmount * 0.08; // subtotal - disc + shipping + tax

    const newOrder: Order = {
      id: orderId,
      userId: currentUser ? currentUser.id : 'anonymous',
      customerName: shippingAddress.fullName,
      customerEmail: shippingAddress.email,
      orderDate: new Date().toISOString().split('T')[0],
      totalAmount: finalBill,
      status: 'Pending',
      shippingAddress,
      items: orderItems,
      paymentStatus: 'Paid',
      estimatedDelivery: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };

    setOrders([newOrder, ...orders]);
    setCart([]); // Clear Shopping bag
    setCouponDiscount(0); // Reset applied coupons
    setCurrentPage(`track`); // Redirect to Track Order status page
    
    // Inject order number directly into input search to help client track immediately
    setTimeout(() => {
      showNotification(`Order placed successfully! Reference ID: ${orderId}`, 'success');
    }, 300);
  };

  // ADMIN OPERATIONS
  const handleAddProduct = (newProduct: Product) => {
    setProducts([newProduct, ...products]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)));
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleUpdateOrderStatus = (orderId: string, status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled') => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const handleAddUser = (newUser: User) => {
    setUsers([...users, newUser]);
  };

  const handleLogout = () => {
    localStorage.removeItem('angel_cart_guest');
    localStorage.removeItem('angel_wishlist_guest');
    localStorage.removeItem('angel_cart');
    localStorage.removeItem('angel_wishlist');
    setCurrentUser(null);
    setCart([]);
    setWishlist([]);
    setCouponDiscount(0);
    setCurrentPage('home');
    showNotification('You have logged out successfully.', 'info');
  };

  const handleUpdateUser = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    setUsers((prevUsers) =>
      prevUsers.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
  };

  return (
    <div id="angel-root" className="min-h-screen bg-[#FAF8F6] text-[#2C1810] flex flex-col font-sans selection:bg-[#F5E6D3] selection:text-[#8B4513]">
      
      {/* GLOBAL TOAST NOTIFICATIONS POPUPS PANEL */}
      <div className="fixed top-24 right-4 z-50 flex flex-col gap-3.5 max-w-sm pointer-events-none">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`pointer-events-auto p-4 rounded-xl border shadow-lg flex items-center gap-3 animate-slide-in text-xs font-semibold ${
              n.type === 'success'
                ? 'bg-green-50 border-green-200 text-green-800'
                : n.type === 'error'
                ? 'bg-red-50 border-red-200 text-red-800'
                : 'bg-blue-50 border-blue-200 text-blue-800'
            }`}
          >
            <span>
              {n.type === 'success' ? '✓' : n.type === 'error' ? '⚠' : 'ℹ'}
            </span>
            <p className="flex-1 font-light leading-snug">{n.message}</p>
          </div>
        ))}
      </div>

      {/* CORE ROUTING SPLIT: ADMIN WORKSPACE VS CUSTOMER STORES */}
      {currentUser && currentUser.role === 'admin' && currentPage === 'admin' ? (
        
        // ADMIN DASHBOARD FULLSCREEN WORKSPACE VIEW
        <div className="flex h-screen overflow-hidden">
          <AdminSidebar
            adminTab={adminTab}
            setAdminTab={setAdminTab}
            onLogout={handleLogout}
            onBackToStore={() => setCurrentPage('home')}
          />
          <main className="flex-1 bg-[#FAF8F6] overflow-y-auto h-full">
            <AdminView
              adminTab={adminTab}
              setAdminTab={setAdminTab}
              products={products}
              orders={orders}
              users={users}
              onAddProduct={handleAddProduct}
              onUpdateProduct={handleUpdateProduct}
              onDeleteProduct={handleDeleteProduct}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onShowNotification={showNotification}
              coupons={coupons}
              onAddCoupon={handleAddCoupon}
              onDeleteCoupon={handleDeleteCoupon}
              onResetSandbox={handleResetSandbox}
            />
          </main>
        </div>

      ) : (

        // STANDARD CUSTOMER VIEW (INCLUDING NAV HEADER + INNER ROUTE VIEW + RESPONSIVE FOOTER)
        <>
          <Header
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            cart={cart}
            wishlist={wishlist}
            currentUser={currentUser}
            onLogout={handleLogout}
            onSearch={(query) => {
              setSearchQuery(query);
              setCurrentPage('shop');
            }}
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              setCurrentPage('shop');
            }}
          />

          <BreadcrumbsNav
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            products={products}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />

          <main className={`flex-1 w-full transition-colors duration-300 ${isDarkMode ? 'bg-[#0D0D0D] text-slate-100' : 'bg-white text-zinc-900'}`}>
            
            {/* ROUTE Home page view */}
            {currentPage === 'home' && (
              <HomeView
                products={products}
                onAddToCart={(pId, sz, col) => handleAddToCart(pId, sz, col)}
                onWishlistToggle={handleWishlistToggle}
                wishlist={wishlist}
                onQuickView={(p) => setQuickViewProduct(p)}
                onViewDetails={(id) => setCurrentPage(`detail-${id}`)}
                setCurrentPage={setCurrentPage}
                onFilterCategory={(cat) => setSelectedCategory(cat)}
              />
            )}

            {/* ROUTE Shop Catalog view */}
            {currentPage === 'shop' && (
              <ShopView
                products={products}
                onAddToCart={(pId, sz, col) => handleAddToCart(pId, sz, col)}
                onWishlistToggle={handleWishlistToggle}
                wishlist={wishlist}
                onQuickView={(p) => setQuickViewProduct(p)}
                onViewDetails={(id) => setCurrentPage(`detail-${id}`)}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                setCurrentPage={setCurrentPage}
              />
            )}

            {/* ROUTE Shopping Cart view */}
            {currentPage === 'cart' && (
              <CartView
                cart={cart}
                products={products}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveFromCart={handleRemoveFromCart}
                setCurrentPage={setCurrentPage}
                couponDiscount={couponDiscount}
                onApplyCoupon={handleApplyCoupon}
                currentUser={currentUser}
                onShowNotification={showNotification}
              />
            )}

            {/* ROUTE Secure Checkout view */}
            {currentPage === 'checkout' && (
              <CheckoutView
                cart={cart}
                products={products}
                onPlaceOrder={handlePlaceOrder}
                couponDiscount={couponDiscount}
                currentUser={currentUser}
                setCurrentPage={setCurrentPage}
              />
            )}

            {/* ROUTE Wishlist favorites view */}
            {currentPage === 'wishlist' && (
              <WishlistView
                wishlist={wishlist}
                products={products}
                onAddToCart={(pId, sz, col) => handleAddToCart(pId, sz, col)}
                onWishlistToggle={handleWishlistToggle}
                onQuickView={(p) => setQuickViewProduct(p)}
                onViewDetails={(id) => setCurrentPage(`detail-${id}`)}
                setCurrentPage={setCurrentPage}
              />
            )}

            {/* ROUTE Track Order Status view */}
            {currentPage === 'track' && (
              <TrackView orders={orders} products={products} />
            )}

            {/* ROUTE Brand Heritage (About) view */}
            {currentPage === 'about' && <AboutView />}

            {/* ROUTE Privacy Policy view */}
            {currentPage === 'privacy' && <PrivacyView />}

            {/* ROUTE Terms of Service view */}
            {currentPage === 'terms' && <TermsView />}

            {/* ROUTE Concierge Contact view */}
            {currentPage === 'contact' && <ContactView onShowNotification={showNotification} />}

            {/* ROUTE Customer Profile dashboard view */}
            {currentPage === 'profile' && (
              <ProfileView
                currentUser={currentUser}
                orders={orders}
                products={products}
                setCurrentPage={setCurrentPage}
                onUpdateUser={handleUpdateUser}
                onShowNotification={showNotification}
              />
            )}

            {/* ROUTE Customer Authentication login view */}
            {currentPage === 'login' && (
              <LoginView
                onLoginSuccess={(user) => {
                  setCurrentUser(user);
                  if (cart.length > 0) {
                    setCurrentPage('checkout');
                    showNotification(`Welcome, ${user.name}! Continuing to your checkout.`, 'success');
                  } else {
                    setCurrentPage(user.role === 'admin' ? 'admin' : 'home');
                  }
                }}
                onShowNotification={showNotification}
                users={users}
                onAddUser={handleAddUser}
              />
            )}

            {/* ROUTE Admin Portal login entry */}
            {currentPage === 'admin-login' && (
              <AdminLoginView
                onLoginSuccess={(user) => {
                  setCurrentUser(user);
                  setCurrentPage('admin');
                }}
                onShowNotification={showNotification}
                users={users}
              />
            )}

            {/* ROUTE Dynamic details viewer for shoe item */}
            {currentPage.startsWith('detail-') && (
              <ProductDetailView
                productId={currentPage.replace('detail-', '')}
                products={products}
                onAddToCart={(pId, sz, col, qty) => handleAddToCart(pId, sz, col, qty)}
                onWishlistToggle={handleWishlistToggle}
                wishlist={wishlist}
                onQuickView={(p) => setQuickViewProduct(p)}
                onViewDetails={(id) => setCurrentPage(`detail-${id}`)}
                setCurrentPage={setCurrentPage}
                onAddReview={handleAddReview}
                onSelectCategory={(cat) => {
                  setSelectedCategory(cat);
                  setCurrentPage('shop');
                }}
              />
            )}

          </main>

          <Footer setCurrentPage={setCurrentPage} onShowNotification={showNotification} />
        </>
      )}

      {/* QUICK VIEW POPUP WINDOWS TRIGGER */}
      {quickViewProduct && (
        <ProductModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={(pId, sz, col, qty) => handleAddToCart(pId, sz, col, qty)}
          onWishlistToggle={handleWishlistToggle}
          isWishlisted={wishlist.includes(quickViewProduct.id)}
        />
      )}

    </div>
  );
}
