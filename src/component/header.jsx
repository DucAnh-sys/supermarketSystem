import React from 'react';

const Header = ({
	searchTerm,
	setSearchTerm,
	categories,
	selectedCategory,
	setSelectedCategory,
	cartCount,
	user,
	onLogout,
	onLoginClick,
	onRegisterClick,
	onCartClick,
	onAccountClick // Thêm prop này để xử lý click vào tài khoản
}) => {
	const isLoggedIn = !!user;

	return (
		<nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
			<div className="container-fluid">
				<a className="navbar-brand d-flex align-items-center" href="#">
					<span style={{ fontSize: '2rem' }}>🛒</span>
					<span className="ms-2 fw-bold text-success fs-4">SuperMart</span>
				</a>

				<div
					className="d-none d-lg-flex flex-grow-1 mx-4"
					style={{ maxWidth: '600px' }}
				>
					<div className="input-group">
						<span className="input-group-text bg-white">
							<i className="bi bi-search"></i>
						</span>
						<input
							type="text"
							className="form-control"
							placeholder="Tìm kiếm sản phẩm..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
						/>
					</div>
				</div>

				<div className="d-flex align-items-center gap-2">
					{/* Category Dropdown */}
					<div className="dropdown">
						<button
							className="btn btn-success dropdown-toggle"
							type="button"
							data-bs-toggle="dropdown"
						>
							<i className="bi bi-list me-2"></i> Danh mục
						</button>

						<ul className="dropdown-menu">
							{categories && categories.length > 0 ? (
								categories.map((category, index) => (
									<li key={index}>
										<a
											className={`dropdown-item ${
												selectedCategory === category ? 'active' : ''
											}`}
											href="#"
											onClick={(e) => {
												e.preventDefault();
												setSelectedCategory(category);
											}}
										>
											{category}
										</a>
									</li>
								))
							) : (
								<li>
									<span className="dropdown-item text-muted">
										Không có danh mục
									</span>
								</li>
							)}
						</ul>
					</div>
					{isLoggedIn ? (
						<>
							<button 
								className="btn btn-outline-secondary position-relative"
								onClick={onCartClick}
							>
								<i className="bi bi-cart3 fs-5"></i>
								{cartCount > 0 && (
									<span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
										{cartCount}
									</span>
								)}
							</button>

				
							<div className="dropdown">
								<button
									className="btn btn-outline-secondary dropdown-toggle d-flex align-items-center"
									type="button"
									data-bs-toggle="dropdown"
								>
									<i className="bi bi-person fs-5 me-2"></i>
									<span className="d-none d-md-inline">{user.fullName || user.username}</span>
								</button>
								<ul className="dropdown-menu dropdown-menu-end">
									<li>
										<a 
											className="dropdown-item" 
											href="#"
											onClick={(e) => {
												e.preventDefault();
												onAccountClick && onAccountClick();
											}}
										>
											<i className="bi bi-person-circle me-2"></i>
											Thông tin tài khoản
										</a>
									</li>
									<li>
										<a className="dropdown-item" href="#">
											<i className="bi bi-bag-check me-2"></i>
											Đơn hàng của tôi
										</a>
									</li>
									<li>
										<a className="dropdown-item" href="#">
											<i className="bi bi-heart me-2"></i>
											Sản phẩm yêu thích
										</a>
									</li>
									<li><hr className="dropdown-divider" /></li>
									<li>
										<a 
											className="dropdown-item text-danger" 
											href="#"
											onClick={(e) => {
												e.preventDefault();
												onLogout();
											}}
										>
											<i className="bi bi-box-arrow-right me-2"></i>
											Đăng xuất
										</a>
									</li>
								</ul>
							</div>
						</>
					) : (
						/* Hiển thị khi CHƯA ĐĂNG NHẬP */
						<>
							<button 
								className="btn btn-outline-success"
								onClick={onLoginClick}
							>
								<i className="bi bi-box-arrow-in-right me-2"></i>
								Đăng nhập
							</button>
							<button 
								className="btn btn-success"
								onClick={onRegisterClick}
							>
								<i className="bi bi-person-plus me-2"></i>
								Đăng ký
							</button>
						</>
					)}
				</div>
			</div>
		</nav>
	);
};

export default Header;