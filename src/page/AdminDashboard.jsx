import React, { useState, useEffect } from "react";
import axios from "axios";
import UserManage from "./admin/UserManage";
import DepositRequest from "./admin/DepositRequest";
import InventoryManager from "./admin/InventoryManager";
import History from "./admin/History";

const AdminDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState("users"); // users, deposit, inventory, transactions
  const [loading, setLoading] = useState(false);

  // Users Management State
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);

  // Deposit Requests State
  const [depositRequests, setDepositRequests] = useState([]);

  // Inventory State
  const [inventory, setInventory] = useState([]);
  const [products, setProducts] = useState([]);
  const [showInventoryModal, setShowInventoryModal] = useState(false);
  const [inventoryForm, setInventoryForm] = useState({
    productId: "",
    quantity: "",
    minQuantity: "",
  });

  // Transactions State
  const [transactions, setTransactions] = useState([]);
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [transactionForm, setTransactionForm] = useState({
    productId: "",
    transactionType: "IN",
    quantity: "",
    notes: "",
  });

  useEffect(() => {
    if (activeTab === "users") fetchUsers();
    if (activeTab === "deposit") fetchDepositRequests();
    if (activeTab === "inventory") fetchInventory();
    if (activeTab === "transactions") fetchTransactions();
  }, [activeTab]);

  // Fetch Functions
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const usersRes = await axios.get("http://localhost:8080/api/admin/users");
      console.log(usersRes.data);
      setUsers(usersRes.data);
    } catch (err) {
      alert("Không thể tải danh sách người dùng!");
    } finally {
      setLoading(false);
    }
  };

  const fetchDepositRequests = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "http://localhost:8080/api/admin/request"
      );
      console.log(response.data);
      setDepositRequests(response.data);
    } catch (err) {
      alert("Không thể tải yêu cầu nạp tiền!");
    } finally {
      setLoading(false);
    }
  };

  const fetchInventory = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const [inventoryRes, productsRes] = await Promise.all([
        axios.get("http://localhost:8080/api/admin/inventory", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get("http://localhost:8080/api/product", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      setInventory(inventoryRes.data);
      setProducts(productsRes.data);
    } catch (err) {
      alert("Không thể tải danh sách kho!");
    } finally {
      setLoading(false);
    }
  };

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        "http://localhost:8080/api/admin/inventory-transactions",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setTransactions(response.data);
    } catch (err) {
      alert("Không thể tải lịch sử giao dịch!");
    } finally {
      setLoading(false);
    }
  };

  // User Management Functions
  const handleToggleUserStatus = async (userId, currentStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:8080/api/admin/users/${userId}/status`,
        { isActive: !currentStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchUsers();
      alert("Cập nhật trạng thái thành công!");
    } catch (err) {
      alert("Không thể cập nhật trạng thái!");
    }
  };

  // Deposit Management Functions
const handleUpdateDepositRequest = async (
  action,
  requestId,
  userId,
  amount,
) => {
  try {
    // ✅ Log dữ liệu FE chuẩn bị gửi
    console.log("Payload gửi lên BE:", {
      requestId,
      userId,
      amount,
      action,
    });

    await axios.post(
      "http://localhost:8080/api/admin/update-deposit-request",
      {
        requestId,
        userId,
        amount,
        action,
      }
    );

    fetchDepositRequests();
    alert(action === "approve" ? "Đã duyệt yêu cầu!" : "Đã từ chối yêu cầu!");
  } catch (err) {
    alert("Không thể xử lý yêu cầu!");
  }
};



  // Inventory Management Functions
  const handleUpdateInventory = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:8080/api/admin/inventory/${inventoryForm.productId}`,
        {
          quantity: parseFloat(inventoryForm.quantity),
          minQuantity: parseFloat(inventoryForm.minQuantity),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setShowInventoryModal(false);
      fetchInventory();
      alert("Cập nhật kho thành công!");
    } catch (err) {
      alert("Không thể cập nhật kho!");
    }
  };

  // Transaction Management Functions
  const handleAddTransaction = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:8080/api/admin/inventory-transactions",
        transactionForm,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setShowTransactionModal(false);
      setTransactionForm({
        productId: "",
        transactionType: "IN",
        quantity: "",
        notes: "",
      });
      fetchTransactions();
      fetchInventory();
      alert("Thêm giao dịch thành công!");
    } catch (err) {
      alert("Không thể thêm giao dịch!");
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString("vi-VN");
  };

  return (
    <div className="min-vh-100 bg-light">
      {/* Header */}
      <nav className="navbar navbar-dark bg-success shadow-sm">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">
            <i className="bi bi-speedometer2 me-2"></i>
            Admin Dashboard
          </span>
          <div className="d-flex align-items-center text-white">
            <span className="me-3">
              <i className="bi bi-person-circle me-2"></i>
              {user?.fullName || user?.username}
            </span>
            <button className="btn btn-outline-light btn-sm" onClick={onLogout}>
              <i className="bi bi-box-arrow-right me-2"></i>
              Đăng xuất
            </button>
          </div>
        </div>
      </nav>

      <div className="container-fluid py-4">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-3 col-lg-2">
            <div className="list-group">
              <button
                className={`list-group-item list-group-item-action ${
                  activeTab === "users" ? "active" : ""
                }`}
                onClick={() => setActiveTab("users")}
              >
                <i className="bi bi-people me-2"></i>
                Quản lý người dùng
              </button>
              <button
                className={`list-group-item list-group-item-action ${
                  activeTab === "deposit" ? "active" : ""
                }`}
                onClick={() => setActiveTab("deposit")}
              >
                <i className="bi bi-cash-coin me-2"></i>
                Yêu cầu nạp tiền
              </button>
              <button
                className={`list-group-item list-group-item-action ${
                  activeTab === "inventory" ? "active" : ""
                }`}
                onClick={() => setActiveTab("inventory")}
              >
                <i className="bi bi-box-seam me-2"></i>
                Quản lý kho
              </button>
              <button
                className={`list-group-item list-group-item-action ${
                  activeTab === "transactions" ? "active" : ""
                }`}
                onClick={() => setActiveTab("transactions")}
              >
                <i className="bi bi-arrow-left-right me-2"></i>
                Lịch sử nhập xuất
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="col-md-9 col-lg-10">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-success"></div>
                <p className="mt-3">Đang tải dữ liệu...</p>
              </div>
            ) : (
              <>
                {activeTab === "users" && (
                  <UserManage
                    users={users}
                    formatPrice={formatPrice}
                    handleToggleUserStatus={handleToggleUserStatus}
                  />
                )}

                {activeTab === "deposit" && (
                  <DepositRequest
                    depositRequests={depositRequests}
                    formatPrice={formatPrice}
                    formatDate={formatDate}
                    handleUpdateDepositRequest={handleUpdateDepositRequest}
                  />
                )}

                {activeTab === "inventory" && (
                  <InventoryManager
                    inventory={inventory}
                    products={products}
                    onOpenInventoryModal={() => setShowInventoryModal(true)}
                    formatDate={formatDate}
                  />
                )}

                {activeTab === "transactions" && (
                  <History
                    transactions={transactions}
                    formatDate={formatDate}
                    onOpenTransactionModal={() => setShowTransactionModal(true)}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Inventory Update Modal */}
      {showInventoryModal && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Cập nhật kho</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowInventoryModal(false)}
                ></button>
              </div>
              <form onSubmit={handleUpdateInventory}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Sản phẩm</label>
                    <select
                      className="form-select"
                      value={inventoryForm.productId}
                      onChange={(e) =>
                        setInventoryForm({
                          ...inventoryForm,
                          productId: e.target.value,
                        })
                      }
                      required
                    >
                      <option value="">Chọn sản phẩm</option>
                      {products.map((p) => (
                        <option key={p.productId} value={p.productId}>
                          {p.productName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Số lượng</label>
                    <input
                      type="number"
                      className="form-control"
                      value={inventoryForm.quantity}
                      onChange={(e) =>
                        setInventoryForm({
                          ...inventoryForm,
                          quantity: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Số lượng tối thiểu</label>
                    <input
                      type="number"
                      className="form-control"
                      value={inventoryForm.minQuantity}
                      onChange={(e) =>
                        setInventoryForm({
                          ...inventoryForm,
                          minQuantity: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowInventoryModal(false)}
                  >
                    Hủy
                  </button>
                  <button type="submit" className="btn btn-success">
                    Cập nhật
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Transaction Modal */}
      {showTransactionModal && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Thêm giao dịch nhập/xuất</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowTransactionModal(false)}
                ></button>
              </div>
              <form onSubmit={handleAddTransaction}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Sản phẩm</label>
                    <select
                      className="form-select"
                      value={transactionForm.productId}
                      onChange={(e) =>
                        setTransactionForm({
                          ...transactionForm,
                          productId: e.target.value,
                        })
                      }
                      required
                    >
                      <option value="">Chọn sản phẩm</option>
                      {products.map((p) => (
                        <option key={p.productId} value={p.productId}>
                          {p.productName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Loại giao dịch</label>
                    <select
                      className="form-select"
                      value={transactionForm.transactionType}
                      onChange={(e) =>
                        setTransactionForm({
                          ...transactionForm,
                          transactionType: e.target.value,
                        })
                      }
                    >
                      <option value="IN">Nhập hàng</option>
                      <option value="OUT">Xuất hàng</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Số lượng</label>
                    <input
                      type="number"
                      className="form-control"
                      value={transactionForm.quantity}
                      onChange={(e) =>
                        setTransactionForm({
                          ...transactionForm,
                          quantity: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Ghi chú</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={transactionForm.notes}
                      onChange={(e) =>
                        setTransactionForm({
                          ...transactionForm,
                          notes: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowTransactionModal(false)}
                  >
                    Hủy
                  </button>
                  <button type="submit" className="btn btn-success">
                    Thêm giao dịch
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
