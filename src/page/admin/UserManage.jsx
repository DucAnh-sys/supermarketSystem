import React from 'react';

const UserManage = ({ users, formatPrice, handleToggleUserStatus }) => {
  return (
    <div className="card shadow-sm">
      <div className="card-header bg-white py-3">
        <h5 className="mb-0 fw-bold">Quản lý người dùng</h5>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>STT</th>
                <th>Tên đăng nhập</th>
                <th>Họ tên</th>
                <th>Email</th>
                <th>Vai trò</th>
                <th>Số dư</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user.userId}>
                  <td>{index + 1}</td>
                  <td>{user.username}</td>
                  <td>{user.fullName}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className="badge bg-info">{user.role?.roleName || 'N/A'}</span>
                  </td>
                  <td className="fw-bold text-success">{(user.balance)} $</td>
                  <td>
                    <span className={`badge ${user.active ? 'bg-success' : 'bg-danger'}`}>
                      {user.active ? 'Active' : 'Not Active'}
                    </span>
                  </td>
                  <td>
                    <button
                      className={`btn btn-sm ${user.active ? 'btn-warning' : 'btn-success'}`}
                      onClick={() => handleToggleUserStatus(user.userId, user.isActive)}
                    >
                      {user.active ? 'Khóa' : 'Mở khóa'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserManage;
