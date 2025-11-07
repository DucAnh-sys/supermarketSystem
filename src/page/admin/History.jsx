import React from 'react';

const History = ({ transactions, formatDate, onOpenTransactionModal }) => {
  return (
    <div className="card shadow-sm">
      <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
        <h5 className="mb-0 fw-bold">Lịch sử nhập xuất kho</h5>
        <button className="btn btn-success" onClick={onOpenTransactionModal}>
          <i className="bi bi-plus-circle me-2"></i>
          Thêm giao dịch
        </button>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Sản phẩm</th>
                <th>Loại</th>
                <th>Số lượng</th>
                <th>Thời gian</th>
                <th>Ghi chú</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((trans) => (
                <tr key={trans.transactionId}>
                  <td>{trans.transactionId}</td>
                  <td>{trans.product?.productName}</td>
                  <td>
                    <span className={`badge ${trans.transactionType === 'IN' ? 'bg-success' : 'bg-danger'}`}>
                      {trans.transactionType === 'IN' ? 'Nhập hàng' : 'Xuất hàng'}
                    </span>
                  </td>
                  <td className="fw-bold">{trans.quantity}</td>
                  <td>{formatDate(trans.transactionDate)}</td>
                  <td>{trans.notes || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default History;
