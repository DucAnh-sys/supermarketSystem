import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "../component/header";
import ProductDetail from "./ProductDetail";
import Profile from "./Profile";
import Cart  from "./Cart";

const Homepage = ({ user, onLogout, onLoginClick, onRegisterClick }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [cartCount, setCartCount] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showAccount, setShowAccount] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Lấy danh sách Category từ API
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/category")
      .then((res) => {
        setCategories(["Tất cả", ...res.data.map((c) => c.categoryName)]);
      })
      .catch(() => setError("Không thể load danh mục!"));
  }, []);

  // Lấy danh sách Product từ API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/product");
        setProducts(res.data);
      } catch (err) {
        setError("Không thể load dữ liệu từ server!");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Lấy số lượng sản phẩm trong giỏ hàng
  useEffect(() => {
    if (user) {
      fetchCartCount();
    }
  }, [user]);

  const fetchCartCount = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8080/api/cart/count", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCartCount(response.data.count || 0);
    } catch (err) {
      console.error("Không thể lấy số lượng giỏ hàng");
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.productName
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "Tất cả" ||
      product.category?.categoryName === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  // Xử lý click vào sản phẩm
  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  // Xử lý hiển thị trang tài khoản
  const handleShowAccount = () => {
    setShowAccount(true);
  };

  const handleBackToHome = () => {
    setShowAccount(false);
  };

  // Xử lý hiển thị giỏ hàng
  const handleShowCart = () => {
    if (!user) {
      alert("Vui lòng đăng nhập để xem giỏ hàng!");
      onLoginClick();
      return;
    }
    setShowCart(true);
  };

  const handleCloseCart = () => {
    setShowCart(false);
    // Refresh cart count after closing
    if (user) {
      fetchCartCount();
    }
  };

  // Thêm vào giỏ hàng từ modal
  const handleAddToCartFromModal = async (product, quantity) => {
    if (!user) {
      alert("Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng!");
      onLoginClick();
      return;
    }

    try {

      await axios.post(
        "http://localhost:8080/api/cart/add",
        {
          userId: user.userId,
          productId: product.productId,
          quantity: quantity,
        },

      );

      setCartCount(cartCount + quantity);
      alert(`Đã thêm ${quantity} ${product.productName} vào giỏ hàng!`);
    } catch (err) {
      alert("Có lỗi xảy ra khi thêm vào giỏ hàng!");
    }
  };

  // Mua ngay
  const handleBuyNow = async (product, quantity) => {
    if (!user) {
      alert("Vui lòng đăng nhập để mua hàng!");
      onLoginClick();
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:8080/api/order/create",
        {
          items: [
            {
              productId: product.productId,
              quantity: quantity,
            },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(
        `Đã đặt mua ${quantity} ${
          product.productName
        }!\nTổng tiền: ${(product.price * quantity)} $`
      );
    } catch (err) {
      alert("Có lỗi xảy ra khi đặt hàng!");
    }
  };

  // Thêm nhanh vào giỏ (từ button trên card)
  const handleQuickAddToCart = async (e, product) => {
    e.stopPropagation(); // Ngăn không mở modal

    if (!user) {
      alert("Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng!");
      onLoginClick();
      return;
    }

    try {
      await axios.post(
        "http://localhost:8080/api/cart/add",
        { 
          userId: user.userId,
          productId: product.productId,
          quantity: 1,
        },

      );

      setCartCount(cartCount + 1);
      alert(`Đã thêm ${product.productName} vào giỏ hàng!`);
    } catch (err) {
      alert("Có lỗi xảy ra khi thêm vào giỏ hàng!");
    }
  };

  return (
    <>
      <div style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
        {/* Header */}
        <Header
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          cartCount={cartCount}
          user={user}
          onLogout={onLogout}
          onLoginClick={onLoginClick}
          onRegisterClick={onRegisterClick}
          onCartClick={handleShowCart}
          onAccountClick={handleShowAccount}
        />

        {/* Main Content - Hiển thị Account hoặc Products */}
        {showAccount ? (
          <div>
            {/* Nút quay lại */}
            <div className="container py-3">
              <button
                className="btn btn-outline-success"
                onClick={handleBackToHome}
              >
                <i className="bi bi-arrow-left me-2"></i>
                Quay lại trang chủ
              </button>
            </div>
            <Profile user={user} />
          </div>
        ) : (
          <div className="container py-4">
            {loading && (
              <div className="text-center py-5">
                <div className="spinner-border text-success"></div>
                <p className="mt-3">Đang tải dữ liệu...</p>
              </div>
            )}

            {error && (
              <div className="alert alert-danger text-center">{error}</div>
            )}

            {!loading && !error && (
              <>
                <div className="mb-4">
                  <h2 className="fw-bold">
                    {selectedCategory === "Tất cả"
                      ? "Tất cả sản phẩm"
                      : selectedCategory}
                  </h2>
                  <p className="text-muted">
                    Tìm thấy {filteredProducts.length} sản phẩm
                  </p>
                </div>

                {filteredProducts.length > 0 ? (
                  <div className="row g-4">
                    {filteredProducts.map((product) => (
                      <div
                        key={product.productId}
                        className="col-12 col-sm-6 col-md-4 col-lg-3"
                      >
                        <div
                          className="card h-100 shadow-sm hover-shadow"
                          style={{ cursor: "pointer" }}
                          onClick={() => handleProductClick(product)}
                        >
                          <div
                            className="card-img-top d-flex align-items-center justify-content-center bg-light"
                            style={{ height: "200px", fontSize: "5rem" }}
                          >
                            {product.image || "🛒"}
                          </div>

                          <div className="card-body d-flex flex-column">
                            <h5 className="card-title">{product.productName}</h5>
                            <p className="card-text text-muted small flex-grow-1">
                              {product.description}
                            </p>
                            <div className="d-flex justify-content-between align-items-center mt-2">
                              <span className="fw-bold text-success fs-5">
                                {(product.price)} $
                              </span>
                              <button
                                className="btn btn-success btn-sm"
                                onClick={(e) => handleQuickAddToCart(e, product)}
                              >
                                <i className="bi bi-cart-plus me-1"></i>
                                Thêm
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-5">
                    <div style={{ fontSize: "5rem" }}>🔍</div>
                    <h3 className="mt-3">Không tìm thấy sản phẩm</h3>
                    <p className="text-muted">Hãy thử từ khóa khác</p>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Product Detail Modal */}
        <ProductDetail
          product={selectedProduct}
          onClose={handleCloseModal}
          onAddToCart={handleAddToCartFromModal}
          onBuyNow={handleBuyNow}
        />

        {/* Cart Modal */}
        {showCart && (
          <Cart
            user={user}
            onClose={handleCloseCart}
          />
        )}
      </div>

      <style>{`
        .hover-shadow {
          transition: all 0.3s ease;
        }
        .hover-shadow:hover {
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
          transform: translateY(-5px);
        }
        .dropdown-item.active {
          background-color: #198754;
        }
      `}</style>
    </>
  );
};

export default Homepage;