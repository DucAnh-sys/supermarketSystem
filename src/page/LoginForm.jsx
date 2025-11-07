
import React from 'react';

const LoginForm = ({ formData, handleChange, handleSubmit, loading, onToggle }) => {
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

			<div className="d-flex justify-content-between align-items-center mb-4">
				<div className="form-check">
					<input
						type="checkbox"
						className="form-check-input"
						id="rememberMe"
					/>
					<label className="form-check-label" htmlFor="rememberMe">
						Ghi nhớ đăng nhập
					</label>
				</div>
				<a href="#" className="text-success text-decoration-none">
					Quên mật khẩu?
				</a>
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
						<i className={`bi bi-box-arrow-in-right me-2`}></i>
						Đăng nhập
					</>
				)}
			</button>

			<div className="text-center">
				<span className="text-muted">Chưa có tài khoản? </span>
				<a
					href="#"
					className="text-success fw-semibold text-decoration-none"
					onClick={(e) => { e.preventDefault(); onToggle(); }}
				>
					Đăng ký ngay
				</a>
			</div>
		</form>
	);
};

export default LoginForm;
