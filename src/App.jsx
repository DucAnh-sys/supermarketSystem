import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Login from "./page/LogIn";
import Homepage from "./page/homepage";
import AdminDashboard from "./page/AdminDashboard";

function App() {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);

  // Kiểm tra xem user đã đăng nhập chưa khi load app
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser && savedUser !== "undefined") {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        console.log("User loaded:", parsedUser);
      } catch (e) {
        console.error("Lỗi parse user:", e);
        localStorage.removeItem("user");
      }
    }
  }, []);

  // Hàm xử lý sau khi đăng nhập thành công
  const handleLoginSuccess = (userData) => {
    console.log("Login success with user:", userData);
    setUser(userData);
    setShowLogin(false);
  };

  // Hàm xử lý đăng xuất
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setShowLogin(false);
    alert("Đã đăng xuất thành công!");
  };

  // Hàm chuyển sang trang đăng nhập
  const handleShowLogin = () => {
    setShowLogin(true);
  };

  // Hàm chuyển sang trang đăng ký
  const handleShowRegister = () => {
    setShowLogin(true);
  };

  // Kiểm tra role của user
  const isAdmin = () => {
    // Kiểm tra nhiều cách để đảm bảo phát hiện admin
    if (!user) return false;
    
    // Cách 1: Kiểm tra role object
    if (user.role?.roleName === 'Admin' || user.role?.roleName === 'admin') {
      return true;
    }
    
    // Cách 2: Kiểm tra roleId
    if (user.roleId === 3 || user.role?.roleId === 3) {
      return true;
    }
    
    // Cách 3: Kiểm tra roleName trực tiếp
    if (user.roleName === 'Admin' || user.roleName === 'admin') {
      return true;
    }
    
    return false;
  };

  // Nếu đang hiển thị trang login
  if (showLogin && !user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // Nếu user đã đăng nhập
  if (user) {
    // Nếu là Admin, hiển thị Admin Dashboard
    if (isAdmin()) {
      return (
        <AdminDashboard 
          user={user} 
          onLogout={handleLogout} 
        />
      );
    }
    
    // Nếu là Customer hoặc role khác, hiển thị Homepage
    return (
      <Homepage
        user={user}
        onLogout={handleLogout}
        onLoginClick={handleShowLogin}
        onRegisterClick={handleShowRegister}
      />
    );
  }

  // Nếu chưa đăng nhập, hiển thị Homepage (guest mode)
  return (
    <Homepage
      user={null}
      onLogout={handleLogout}
      onLoginClick={handleShowLogin}
      onRegisterClick={handleShowRegister}
    />
  );
}

export default App;