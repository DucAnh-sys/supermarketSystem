import React, { useState, useEffect } from "react";
import axios from "axios";

const Cart = ({ user, onClose }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [balance, setBalance] = useState(0);
  // Lấy giỏ hàng từ API
  useEffect(() => {
    if (user) {
      fetchCart();
      getBalance();
    }
  }, [user]);

  const getBalance = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/user/${user.userId}`
      );
      setBalance(response.data.balance);
    } catch (err) {
      console.error("Không lấy được số dư");
    }
  };
  const fetchCart = async () => {
    try {
      console.log("Cart fetch userId:", user.userId);
      const response = await axios.get("http://localhost:8080/api/cart", {
        params: {
          userId: user.userId,
        },
      });
      console.log("Cart data:", response.data);
      // Normalize items: ensure each item has a stable unique id used for React keys
      const normalized = response.data.map((it, idx) => {
        const uid =
          it.cartItemId ?? it.id ?? (it.product && it.product.productId) ?? idx;
        return { ...it, selected: false, __uid: uid };
      });
      setCartItems(normalized);
    } catch (err) {
      setError("Không thể tải giỏ hàng!");
    } finally {
      setLoading(false);
    }
  };

  // Toggle chọn sản phẩm
  const toggleSelectItem = (itemUid) => {
    setCartItems(
      cartItems.map((item) =>
        item.__uid === itemUid ? { ...item, selected: !item.selected } : item
      )
    );
  };

  // Xóa sản phẩm khỏi giỏ hàng
  const removeItem = async (itemUid) => {
    try {
      const token = localStorage.getItem("token");
      // Find the server-side id if available
      const item = cartItems.find((i) => i.__uid === itemUid);
      const serverId = item?.cartItemId ?? itemUid;
      await axios.delete(`http://localhost:8080/api/cart/${serverId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCartItems(cartItems.filter((i) => i.__uid !== itemUid));
    } catch (err) {
      alert("Không thể xóa sản phẩm!");
    }
  };

  // Tính tổng tiền các sản phẩm đã chọn
  const calculateTotal = () => {
    return cartItems
      .filter((item) => item.selected)
      .reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // Xác nhận đơn hàng
  const handleConfirm = async () => {
    const selectedItems = cartItems.filter((item) => item.selected);

    if (selectedItems.length === 0) {
      alert("Vui lòng chọn ít nhất một sản phẩm!");
      return;
    }

    try {

      await axios.post(
        "http://localhost:8080/api/order/create",
        {
          items: selectedItems.map((item) => ({
            productId: item.product?.productId || item.productId,
            quantity: item.quantity,
          })),
        },

      );

      alert("Đặt hàng thành công!");
      fetchCart(); // Refresh cart
    } catch (err) {
      alert("Có lỗi xảy ra khi đặt hàng!");
    }
  };

  if (!user) {
    return null;
  }

  return (
    <>
      {/* Modal Overlay */}
      <div className="modal-overlay" onClick={onClose}>
        {/* Modal Content */}
        <div
          className="modal-content-cart"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="container-fluid h-100 d-flex flex-column">
            <div className="row flex-grow-1">
              {/* Left Side - Cart Items */}
              <div className="col-lg-8 d-flex flex-column">
                <div className="card shadow-sm mb-4 flex-grow-1 d-flex flex-column">
                  <div className="card-header bg-white py-3 d-flex align-items-center justify-content-between">
                    <h4 className="mb-0 fw-bold">
                      <i className="bi bi-cart3 me-2"></i>
                      Your Shopping Cart
                    </h4>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={onClose}
                      aria-label="Close cart"
                    ></button>
                  </div>
                  <div className="card-body p-0 flex-grow-1">
                    {loading ? (
                      <div className="text-center py-5">
                        <div className="spinner-border text-success"></div>
                        <p className="mt-3">Đang tải giỏ hàng...</p>
                      </div>
                    ) : error ? (
                      <div className="alert alert-danger m-3">{error}</div>
                    ) : cartItems.length === 0 ? (
                      <div className="text-center py-5">
                        <i className="bi bi-cart-x display-1 text-muted"></i>
                        <h5 className="mt-3">Giỏ hàng trống</h5>
                        <p className="text-muted">
                          Hãy thêm sản phẩm vào giỏ hàng!
                        </p>
                      </div>
                    ) : (
                      <div
                        className="list-group list-group-flush cart-items-scroll"
                        style={{
                          height: "60vh",
                          overflowY: "auto",
                          overflowX: "hidden",
                        }}
                      >
                        {cartItems.map((item) => (
                          <div
                            key={item.__uid}
                            className="list-group-item p-4 position-relative"
                          >
                            <div className="d-flex align-items-start">
                              {/* Checkbox */}
                              <div className="form-check me-3 mt-2">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  checked={item.selected || false}
                                  onChange={() => toggleSelectItem(item.__uid)}
                                  style={{
                                    width: "20px",
                                    height: "20px",
                                    cursor: "pointer",
                                  }}
                                />
                              </div>

                              {/* Product Image */}
                              <div
                                className="bg-light rounded d-flex align-items-center justify-content-center me-3"
                                style={{
                                  width: "120px",
                                  height: "120px",
                                  fontSize: "3rem",
                                  flexShrink: 0,
                                }}
                              >
                                🛒
                              </div>

                              {/* Product Info */}
                              <div className="flex-grow-1">
                                <h5 className="mb-2 fw-bold">
                                  {item.productName}
                                </h5>
                                <p className="text-muted mb-3 small">
                                  {item.description}
                                </p>
                                <div className="d-flex align-items-center justify-content-between">
                                  <span className="fs-5 fw-bold text-success">
                                    {item.price} $
                                  </span>
                                  <div className="d-flex align-items-center">
                                    <button
                                      className="btn btn-light border rounded-circle px-2 py-1 me-2"
                                      style={{ width: "32px", height: "32px" }}
                                      onClick={() => handleDecrease(item.__uid)} // bạn tự xử lý
                                    >
                                      -
                                    </button>

                                    <span className="fw-bold">
                                      {item.quantity}
                                    </span>

                                    <button
                                      className="btn btn-light border rounded-circle px-2 py-1 ms-2"
                                      style={{ width: "32px", height: "32px" }}
                                      onClick={() => handleIncrease(item.__uid)} // bạn tự xử lý
                                    >
                                      +
                                    </button>
                                  </div>
                                </div>
                              </div>

                              {/* Delete Button */}
                              <button
                                className="btn btn-link text-danger position-absolute top-0 end-0 m-3"
                                onClick={() => removeItem(item.__uid)}
                                title="Xóa sản phẩm"
                              >
                                <i className="bi bi-trash fs-5"></i>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Side - Cart Summary */}
              <div className="col-lg-4">
                <div className="card shadow-sm h-100">
                  <div className="card-header bg-white py-3">
                    <h5 className="mb-0 fw-bold">
                      <i className="bi bi-receipt me-2"></i>
                      Your cart
                    </h5>
                    <div className="d-flex justify-content-between align-items-center mb-3 p-3 rounded shadow-sm bg-light">
                      <span className="fw-bold">
                        <i className="bi bi-wallet2 me-2"></i>
                        Số dư tài khoản
                      </span>
                      <span className="fw-bold text-primary">{balance} $</span>
                    </div>
                  </div>
                  <div className="card-body d-flex flex-column">
                    {cartItems.filter((item) => item.selected).length > 0 ? (
                      <>
                        {/* Selected Items List with Scroll */}
                        <div
                          className="mb-3 selected-items-scroll flex-grow-1"
                          style={{
                            maxHeight: "400px",
                            overflowY: "auto",
                            overflowX: "hidden",
                          }}
                        >
                          {cartItems
                            .filter((item) => item.selected)
                            .map((item) => (
                              <div
                                key={item.__uid}
                                className="d-flex align-items-center mb-3 pb-3 border-bottom"
                              >
                                <div
                                  className="bg-light rounded d-flex align-items-center justify-content-center me-3"
                                  style={{
                                    width: "50px",
                                    height: "50px",
                                    fontSize: "1.5rem",
                                    flexShrink: 0,
                                  }}
                                >
                                  🛒
                                </div>
                                <div className="flex-grow-1">
                                  <div className="small fw-semibold text-truncate">
                                    {item.productName}
                                  </div>
                                  <div className="text-muted small">
                                    x{item.quantity}
                                  </div>
                                </div>
                                <div className="fw-bold text-end">
                                  {item.price} $
                                </div>
                              </div>
                            ))}
                        </div>

                        {/* Total */}
                        <div className="d-flex justify-content-between align-items-center mb-4 py-3 border-top">
                          <span className="fw-bold fs-5">Total</span>
                          <span className="fw-bold fs-4 text-success">
                            {calculateTotal()} $
                          </span>
                        </div>

                        {/* Confirm Button */}
                        <button
                          className="btn btn-success w-100 btn-lg"
                          onClick={handleConfirm}
                        >
                          <i className="bi bi-check-circle me-2"></i>
                          Confirm Order
                        </button>
                        {calculateTotal() > user.balance && (
                          <div className="alert alert-danger text-center">
                            Số dư không đủ để thanh toán!
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="text-center text-muted py-5 my-auto">
                        <i className="bi bi-cart-x fs-1"></i>
                        <p className="mt-3 mb-0">Chưa chọn sản phẩm nào</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* Modal Overlay */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.6);
          z-index: 1050;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeIn 0.3s ease;
        }

        /* Modal Content */
        .modal-content-cart {
          background: white;
          border-radius: 15px;
          width: 100%;
          max-width: 1400px;
          max-height: 90vh;
          overflow: visible;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
          animation: slideUp 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            transform: translateY(50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .form-check-input:checked {
          background-color: #198754;
          border-color: #198754;
        }
        
        .list-group-item {
          transition: background-color 0.2s;
        }
        
        .list-group-item:hover {
          background-color: #f8f9fa;
        }
        
        /* Custom Scrollbar for Cart Items */
        .cart-items-scroll::-webkit-scrollbar {
          width: 8px;
        }
        .cart-items-scroll::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .cart-items-scroll::-webkit-scrollbar-thumb {
          background: #198754;
          border-radius: 10px;
        }
        .cart-items-scroll::-webkit-scrollbar-thumb:hover {
          background: #157347;
        }
        
        /* Custom Scrollbar for Selected Items */
        .selected-items-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .selected-items-scroll::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .selected-items-scroll::-webkit-scrollbar-thumb {
          background: #198754;
          border-radius: 10px;
        }
        .selected-items-scroll::-webkit-scrollbar-thumb:hover {
          background: #157347;
        }
        
        /* Firefox scrollbar */
        .cart-items-scroll,
        .selected-items-scroll {
          scrollbar-width: thin;
          scrollbar-color: #198754 #f1f1f1;
        }

        /* Responsive */
        @media (max-width: 991px) {
          .modal-content-cart {
            max-height: 95vh;
          }
        }
      `}</style>
    </>
  );
};

export default Cart;
