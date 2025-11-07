import React from 'react';

const InventoryManager = ({ inventory, products, onOpenInventoryModal, formatDate }) => {
  return (
    <div className="card shadow-sm">
      <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
        <h5 className="mb-0 fw-bold">Quản lý kho</h5>
        <button className="btn btn-success" onClick={onOpenInventoryModal}>
          <i className="bi bi-plus-circle me-2"></i>
          Cập nhật kho
        </button>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Sản phẩm</th>
                <th>Số lượng hiện tại</th>
                <th>Số lượng tối thiểu</th>
                <th>Trạng thái</th>
                <th>Cập nhật lần cuối</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item) => (
                <tr key={item.inventoryId}>
                  <td>
                    <div className="fw-bold">{item.product?.productName}</div>
                    <small className="text-muted">{item.product?.category?.categoryName}</small>
                  </td>
                  <td className="fw-bold">{item.quantity}</td>
                  <td>{item.minQuantity}</td>
                  <td>
                    {item.quantity <= item.minQuantity ? (
                      <span className="badge bg-danger">Cần nhập hàng</span>
                    ) : item.quantity <= item.minQuantity * 2 ? (
                      <span className="badge bg-warning">Sắp hết</span>
                    ) : (
                      <span className="badge bg-success">Đủ hàng</span>
                    )}
                  </td>
                  <td>{formatDate(item.lastUpdated)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InventoryManager;
