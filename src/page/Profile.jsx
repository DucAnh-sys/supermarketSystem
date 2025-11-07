import React, { useState, useEffect } from "react";
import axios from "axios";

const Profile = ({ user }) => {
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [depositAmount, setDepositAmount] = useState("");
  const [depositing, setDepositing] = useState(false);

  // Lấy thông tin user từ API
  useEffect(() => {
    if (user) {
      console.log("Fetching user info for userId:", user.userId);
      fetchUserInfo();
    }
  }, [user]);

  const fetchUserInfo = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/user/${user.userId}`,
        {}
      );
      console.log(response.data);
      setUserInfo(response.data);
    } catch (err) {
      setError("Không thể tải thông tin tài khoản!");
    } finally {
      setLoading(false);
    }
  };

  // Xử lý nạp tiền
  const handleDeposit = async () => {
    const amount = parseFloat(depositAmount);

    if (!amount || amount <= 0) {
      alert("Vui lòng nhập số tiền hợp lệ!");
      return;
    }

    if (amount < 10) {
      alert("Số tiền nạp tối thiểu là 10 $!");
      console.log("Deposit amount too low:", amount);
      return;
    }

    setDepositing(true);

    try {
       await axios.post(
        "http://localhost:8080/api/user/deposit",
        { 
            userId: user.userId,
            amount: amount,
          },
        
      );

      // Cập nhật thông tin user  


      setDepositAmount("");
      setShowDepositModal(false);
      alert(`Nạp tiền thành công! Vui Lòng Đợi Xác Nhận Từ Hệ Thống.`);
    } catch (err) {
      alert("Có lỗi xảy ra khi nạp tiền!");
    } finally {
      setDepositing(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner-border text-success"></div>
          <p className="mt-3">Đang tải thông tin...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row">
        {/* Left Side - User Info */}
        <div className="col-lg-8">
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-white py-3">
              <h4 className="mb-0 fw-bold">
                <i className="bi bi-person-circle me-2"></i>
                Thông tin tài khoản
              </h4>
            </div>
            <div className="card-body p-4">
              {/* Avatar Section */}
              <div className="text-center mb-4 pb-4 border-bottom">
                <div
                  className="bg-success rounded-circle d-inline-flex align-items-center justify-content-center text-white mb-3"
                  style={{ width: "120px", height: "120px", fontSize: "3rem" }}
                >
                  {userInfo?.fullName?.charAt(0).toUpperCase() ||
                    userInfo?.username?.charAt(0).toUpperCase() ||
                    "?"}
                </div>
                <h4 className="fw-bold mb-1">
                  {userInfo?.fullName || "Người dùng"}
                </h4>
                <p className="text-muted">@{userInfo?.username}</p>
              </div>

              {/* Info Fields */}
              <div className="row g-4">
                <div className="col-md-6">
                  <label className="form-label text-muted small fw-semibold">
                    <i className="bi bi-person me-2"></i>Họ và tên
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    value={userInfo?.fullName || ""}
                    readOnly
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-muted small fw-semibold">
                    <i className="bi bi-at me-2"></i>Tên đăng nhập
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    value={userInfo?.username || ""}
                    readOnly
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-muted small fw-semibold">
                    <i className="bi bi-envelope me-2"></i>Email
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    value={userInfo?.email || ""}
                    readOnly
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-muted small fw-semibold">
                    <i className="bi bi-telephone me-2"></i>Số điện thoại
                  </label>
                  <input
                    type="tel"
                    className="form-control form-control-lg"
                    value={userInfo?.phoneNumber || "Chưa cập nhật"}
                    readOnly
                  />
                </div>

                <div className="col-12">
                  <label className="form-label text-muted small fw-semibold">
                    <i className="bi bi-geo-alt me-2"></i>Địa chỉ
                  </label>
                  <textarea
                    className="form-control form-control-lg"
                    rows="2"
                    value={userInfo?.address || "Chưa cập nhật"}
                    readOnly
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-4 border-top">
                <button className="btn btn-outline-success me-2">
                  <i className="bi bi-pencil me-2"></i>
                  Chỉnh sửa thông tin
                </button>
                <button className="btn btn-outline-secondary">
                  <i className="bi bi-shield-lock me-2"></i>
                  Đổi mật khẩu
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Balance & Actions */}
        <div className="col-lg-4">
          {/* Balance Card */}
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-success text-white py-3">
              <h5 className="mb-0 fw-bold">
                <i className="bi bi-wallet2 me-2"></i>
                Số dư tài khoản
              </h5>
            </div>
            <div className="card-body text-center p-4">
              <div className="mb-3">
                <small className="text-muted d-block mb-2">
                  Số dư hiện tại
                </small>
                <h2 className="fw-bold text-success mb-0">
                  {userInfo?.balance || 0} $
                </h2>
              </div>
              <button
                className="btn btn-success w-100 btn-lg"
                onClick={() => setShowDepositModal(true)}
              >
                <i className="bi bi-plus-circle me-2"></i>
                Nạp tiền
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="card shadow-sm">
            <div className="card-header bg-white py-3">
              <h5 className="mb-0 fw-bold">Thống kê</h5>
            </div>
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                <div>
                  <i className="bi bi-bag-check text-success fs-4 me-2"></i>
                  <span className="text-muted">Đơn hàng</span>
                </div>
                <span className="fw-bold fs-5">
                  {userInfo?.totalOrders || 0}
                </span>
              </div>
              <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                <div>
                  <i className="bi bi-cart-check text-success fs-4 me-2"></i>
                  <span className="text-muted">Đã mua</span>
                </div>
                <span className="fw-bold fs-5">
                  {userInfo?.totalPurchased || 0}
                </span>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <i className="bi bi-calendar-check text-success fs-4 me-2"></i>
                  <span className="text-muted">Ngày tham gia</span>
                </div>
                <span className="text-muted small">
                  {userInfo?.createdAt
                    ? new Date(userInfo.createdAt).toLocaleDateString("vi-VN")
                    : "N/A"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deposit Modal */}
      {showDepositModal && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setShowDepositModal(false)}
        >
          <div
            className="modal-dialog modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header border-0">
                <h5 className="modal-title fw-bold">
                  <i className="bi bi-wallet2 me-2 text-success"></i>
                  Nạp tiền vào tài khoản
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDepositModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Số dư hiện tại:
                  </label>
                  <div className="alert alert-info mb-3">
                    <h4 className="mb-0 fw-bold text-success">
                      {userInfo?.balance || 0} $
                    </h4>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Số tiền muốn nạp:
                  </label>
                  <div className="input-group input-group-lg">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Nhập số tiền"
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                      min="10000"
                    />
                    <span className="input-group-text">$</span>
                  </div>
                  <small className="text-muted">
                    Số tiền tối thiểu: 10,000 VND
                  </small>
                </div>

                {/* Quick Amount Buttons */}
                <div className="mb-4">
                  <label className="form-label fw-semibold mb-2">
                    Chọn nhanh:
                  </label>
                  <div className="d-flex gap-2 flex-wrap">
                    {[50, 100, 200, 500, 1000].map((amount) => (
                      <button
                        key={amount}
                        className="btn btn-outline-success"
                        onClick={() => setDepositAmount(amount.toString())}
                      >
                        {amount} $
                      </button>
                    ))}
                  </div>
                </div>

                {depositAmount && (
                  <div className="alert alert-success">
                    <strong>Số dư sau khi nạp:</strong>
                    <h5 className="mb-0 mt-2 text-success">
                      {(userInfo?.balance || 0) + parseFloat(depositAmount)} $
                    </h5>
                  </div>
                )}
              </div>
              <div className="modal-footer border-0">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowDepositModal(false)}
                >
                  Hủy
                </button>
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={handleDeposit}
                  disabled={depositing}
                >
                  {depositing ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Đang xử lý...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check-circle me-2"></i>
                      Xác nhận nạp tiền
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .form-control:read-only {
          background-color: #f8f9fa;
          cursor: default;
        }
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

export default Profile;
