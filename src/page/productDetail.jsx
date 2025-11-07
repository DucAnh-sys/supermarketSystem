import React, { useState } from 'react';

const ProductDetail = ({ product, onClose, onAddToCart, onBuyNow }) => {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;


  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= (product.stock || 999)) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  const handleBuyNow = () => {
    onBuyNow(product, quantity);
    onClose();
  };

  return (
    <div 
      className="modal fade show" 
      style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
    >
      <div 
        className="modal-dialog modal-dialog-centered modal-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <div className="modal-header border-0">
            <h5 className="modal-title fw-bold">Chi tiết sản phẩm</h5>
            <button 
              type="button" 
              className="btn-close" 
              onClick={onClose}
            ></button>
          </div>

          <div className="modal-body">
            <div className="row">
              {/* Product Image */}
              <div className="col-md-5">
                <div 
                  className="bg-light rounded d-flex align-items-center justify-content-center"
                  style={{ height: '300px', fontSize: '8rem' }}
                >
                  {product.image || '🛒'}
                </div>
              </div>

              {/* Product Info */}
              <div className="col-md-7">
                <h3 className="fw-bold mb-3">{product.productName}</h3>
                
                <div className="mb-3">
                  <span className="badge bg-success">
                    {product.category?.categoryName || 'Chưa phân loại'}
                  </span>
                </div>

                <p className="text-muted mb-4">
                  {product.description || 'Không có mô tả'}
                </p>

                <div className="mb-3">
                  <span className="text-muted">Giá:</span>
                  <h4 className="text-success fw-bold mb-0">
                    {(product.price)} $
                    {product.unit && (
                      <span className="fs-6 text-muted"> / {product.unit}</span>
                    )}
                  </h4>
                </div>

                {product.stock && (
                  <div className="mb-4">
                    <span className="text-muted">Còn lại:</span>
                    <span className="ms-2 fw-bold">
                      {product.stock} {product.unit || 'sản phẩm'}
                    </span>
                  </div>
                )}

                {/* Quantity Control */}
                <div className="mb-4">
                  <label className="form-label fw-bold">Số lượng:</label>
                  <div className="d-flex align-items-center gap-3">
                    <div className="btn-group" role="group">
                      <button 
                        className="btn btn-outline-secondary"
                        onClick={() => handleQuantityChange(-1)}
                        disabled={quantity <= 1}
                      >
                        <i className="bi bi-dash-lg"></i>
                      </button>
                      <button className="btn btn-outline-secondary" disabled>
                        <span className="fw-bold px-3">{quantity}</span>
                      </button>
                      <button 
                        className="btn btn-outline-secondary"
                        onClick={() => handleQuantityChange(1)}
                        disabled={product.stock && quantity >= product.stock}
                      >
                        <i className="bi bi-plus-lg"></i>
                      </button>
                    </div>
                    {product.unit && (
                      <span className="text-muted">{product.unit}</span>
                    )}
                  </div>
                </div>

                {/* Total Price */}
                <div className="mb-4 p-3 bg-light rounded">
                  <div className="d-flex justify-content-between">
                    <span className="fw-bold">Tổng tiền:</span>
                    <span className="text-success fw-bold fs-4">
                      {(product.price * quantity)} $
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="d-grid gap-2">
                  <button 
                    className="btn btn-success btn-lg"
                    onClick={handleBuyNow}
                  >
                    <i className="bi bi-credit-card me-2"></i>
                    Mua ngay
                  </button>
                  <button 
                    className="btn btn-outline-success btn-lg"
                    onClick={handleAddToCart}
                  >
                    <i className="bi bi-cart-plus me-2"></i>
                    Thêm vào giỏ hàng
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .modal.show {
          animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default ProductDetail;