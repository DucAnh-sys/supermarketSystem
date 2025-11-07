
import React from 'react';

const RegisterForm = ({ formData, handleChange, handleSubmit, loading, onToggle }) => {
	return (
		<form onSubmit={handleSubmit}>
			{/* Username */}
			<div className="mb-3">
				<label className="form-label fw-semibold">
					<i className="bi bi-person me-2"></i>Tên đăng nhập
				</label>
				<input
					type="text"
					className="form-control form-control-lg"
					name="username"
					value={formData.username}
					onChange={handleChange}
					placeholder="Nhập tên đăng nhập"
					required
				/>
			</div>

			{/* Email */}
			<div className="mb-3">
				<label className="form-label fw-semibold">
					<i className="bi bi-envelope me-2"></i>Email
				</label>
				<input
					type="email"
					className="form-control form-control-lg"
					name="email"
					value={formData.email}
					onChange={handleChange}
					placeholder="Nhập email"
					required
				/>
			</div>

			{/* Full Name */}
			<div className="mb-3">
				<label className="form-label fw-semibold">
					<i className="bi bi-person-badge me-2"></i>Họ và tên
				</label>
				<input
					type="text"
					className="form-control form-control-lg"
					name="fullName"
					value={formData.fullName}
					onChange={handleChange}
					placeholder="Nhập họ và tên"
					required
				/>
			</div>

			{/* Phone Number */}
			<div className="mb-3">
				<label className="form-label fw-semibold">
					<i className="bi bi-telephone me-2"></i>Số điện thoại
				</label>
				<input
					type="tel"
					className="form-control form-control-lg"
					name="phoneNumber"
					value={formData.phoneNumber}
					onChange={handleChange}
					placeholder="Nhập số điện thoại"
					required
				/>
			</div>

			{/* Password */}
			<div className="mb-3">
				<label className="form-label fw-semibold">
					<i className="bi bi-lock me-2"></i>Mật khẩu
				</label>
				<input
					type="password"
					className="form-control form-control-lg"
					name="password"
					value={formData.password}
					onChange={handleChange}
					placeholder="Nhập mật khẩu"
					required
				/>
			</div>

			<button
				type="submit"
				className="btn btn-success btn-lg w-100 mb-3"
				disabled={loading}
			>
				{loading ? (
					<>
						<span className="spinner-border spinner-border-sm me-2"></span>
						Đang xử lý...
					</>
				) : (
					<>
						<i className={`bi bi-person-plus me-2`}></i>
						Đăng ký
					</>
				)}
			</button>

			<div className="text-center">
				<span className="text-muted">Đã có tài khoản? </span>
				<a
					href="#"
					className="text-success fw-semibold text-decoration-none"
					onClick={(e) => { e.preventDefault(); onToggle(); }}
				>
					Đăng nhập
				</a>
			</div>
		</form>
	);
};

export default RegisterForm;
