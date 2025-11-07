import React, { useState } from "react";
import axios from "axios";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

const Login = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true); // true = Login, false = Register
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: "",
    fullName: "",
    phoneNumber: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(""); // Clear error when user types
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post("http://localhost:8080/api/login", {
        username: formData.username,
        password: formData.password,
      });
      console.log("Login response:", response.data);
      // Lưu token và thông tin user vào localStorage
      localStorage.setItem("user", JSON.stringify(response.data));
      localStorage.setItem("role", response.data.role);
      onLoginSuccess(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin!"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/register",
        {
          username: formData.username,
          password: formData.password,
          email: formData.email,
          fullName: formData.fullName,
          phoneNumber: formData.phoneNumber,
        }
      );

      // Sau khi đăng ký thành công, tự động đăng nhập
      alert("Đăng ký thành công! Đang chuyển sang đăng nhập...");
      setIsLogin(true);
      setFormData({
        ...formData,
        email: "",
        fullName: "",
        phoneNumber: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Đăng ký thất bại. Vui lòng thử lại!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-10 col-lg-8">
            <div className="card shadow-lg border-0">
              <div className="row g-0">
                {/* Left Side - Image/Brand */}
                <div className="col-md-5 bg-success text-white p-5 d-flex flex-column justify-content-center">
                  <div className="text-center mb-4">
                    <span style={{ fontSize: "5rem" }}>🛒</span>
                  </div>
                  <h2 className="fw-bold text-center mb-3">SuperMart</h2>
                  <p className="text-center">
                    Hệ thống siêu thị trực tuyến hiện đại, mang đến trải nghiệm
                    mua sắm tuyệt vời
                  </p>
                  <div className="mt-4">
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill fs-4 me-3"></i>
                      <span>Sản phẩm đa dạng, chất lượng</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-check-circle-fill fs-4 me-3"></i>
                      <span>Giao hàng nhanh chóng</span>
                    </div>
                    <div className="d-flex align-items-center">
                      <i className="bi bi-check-circle-fill fs-4 me-3"></i>
                      <span>Giá cả cạnh tranh</span>
                    </div>
                  </div>
                </div>

                {/* Right Side - Form */}
                <div className="col-md-7 p-5">
                  <div className="mb-4">
                    <h3 className="fw-bold mb-2">
                      {isLogin ? "Đăng nhập" : "Đăng ký tài khoản"}
                    </h3>
                    <p className="text-muted">
                      {isLogin
                        ? "Chào mừng bạn quay trở lại!"
                        : "Tạo tài khoản mới để bắt đầu mua sắm"}
                    </p>
                  </div>

                  {error && (
                    <div className="alert alert-danger" role="alert">
                      <i className="bi bi-exclamation-circle me-2"></i>
                      {error}
                    </div>
                  )}

                  {isLogin ? (
                    <LoginForm
                      formData={formData}
                      handleChange={handleChange}
                      handleSubmit={handleLogin}
                      loading={loading}
                      onToggle={() => {
                        setIsLogin(false);
                        setError("");
                        setFormData({
                          username: "",
                          password: "",
                          email: "",
                          fullName: "",
                          phoneNumber: "",
                        });
                      }}
                    />
                  ) : (
                    <RegisterForm
                      formData={formData}
                      handleChange={handleChange}
                      handleSubmit={handleRegister}
                      loading={loading}
                      onToggle={() => {
                        setIsLogin(true);
                        setError("");
                        setFormData({
                          username: "",
                          password: "",
                          email: "",
                          fullName: "",
                          phoneNumber: "",
                        });
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .form-control:focus {
          border-color: #198754;
          box-shadow: 0 0 0 0.2rem rgba(25, 135, 84, 0.25);
        }
        .card {
          border-radius: 15px;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Login;
