import React from "react";

const DepositRequest = ({
  depositRequests,
  formatPrice,
  formatDate,
  handleUpdateDepositRequest,
}) => {
  return (
    <div className="card shadow-sm">
      <div className="card-header bg-white py-3">
        <h5 className="mb-0 fw-bold">Yêu cầu nạp tiền</h5>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Người dùng</th>
                <th>Số tiền</th>
                <th>Thời gian</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {depositRequests.map((request, index) => (
                <tr key={request.requestId}>
                  <td>{index + 1}</td>
                  <td>
                    <div>
                      <div className="fw-bold">{request.fullName}</div>
                      <small className="text-muted">
                        {request.user?.username}
                      </small>
                    </div>
                  </td>
                  <td className="fw-bold text-success">{request.amount}$</td>
                  <td>{formatDate(request.requestDate)}</td>
                  <td>
                    <span
                      className={`badge ${
                        request.status === "Pending"
                          ? "bg-warning"
                          : request.status === "Approved"
                          ? "bg-success"
                          : "bg-danger"
                      }`}
                    >
                      {request.status === "Pending"
                        ? "Chờ duyệt"
                        : request.status === "Approved"
                        ? "Đã duyệt"
                        : "Từ chối"}
                    </span>
                  </td>
                  <td>
                    {request.status === "Pending" && (
                      <div className="btn-group btn-group-sm">
                        <button
                          className="btn btn-success"
                          onClick={() =>
                            handleUpdateDepositRequest(
                              "approve",
                              request.requestId,
                              request.userId,
                              request.amount
                            )
                          }
                        >
                          Duyệt
                        </button>

                        <button
                          className="btn btn-danger"
                          onClick={() =>
                            handleUpdateDepositRequest(
                              "reject",
                              request.requestId
                            )
                          }
                        >
                          Từ chối
                        </button>
                      </div>
                    )}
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

export default DepositRequest;
