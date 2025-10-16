import { useNavigate } from "react-router-dom"

function Header() {
    const navigate = useNavigate();
    const logout = () => {
        navigate("/login")
    }    
    return (
        <>
            {/* [ Header Topbar ] start */}
            <header className="pc-header">
                <div className="header-wrapper">
                    {" "}
                    {/* [Mobile Media Block] start */}
                    <div className="me-auto pc-mob-drp">
                        <ul className="list-unstyled">
                            <li className="pc-h-item pc-sidebar-collapse">
                                <a href="#" className="pc-head-link ms-0" id="sidebar-hide">
                                    <i className="ph ph-list" />
                                </a>
                            </li>
                            <li className="pc-h-item pc-sidebar-popup">
                                <a href="#" className="pc-head-link ms-0" id="mobile-collapse">
                                    <i className="ph ph-list" />
                                </a>
                            </li>
                            <li className="dropdown pc-h-item">
                                <a
                                    className="pc-head-link dropdown-toggle arrow-none m-0 trig-drp-search"
                                    data-bs-toggle="dropdown"
                                    href="#"
                                    role="button"
                                    aria-haspopup="false"
                                    aria-expanded="false"
                                >
                                    <i className="ph ph-magnifying-glass" />
                                </a>
                                <div className="dropdown-menu pc-h-dropdown drp-search">
                                    <form className="px-3 py-2">
                                        <input
                                            type="search"
                                            className="form-control border-0 shadow-none"
                                            placeholder="Search here. . ."
                                        />
                                    </form>
                                </div>
                            </li>
                        </ul>
                    </div>
                    {/* [Mobile Media Block end] */}
                    <div className="ms-auto">
                        <ul className="list-unstyled">
                            <li className="dropdown pc-h-item">
                                <a
                                    className="pc-head-link dropdown-toggle arrow-none me-0"
                                    data-bs-toggle="dropdown"
                                    href="#"
                                    role="button"
                                    aria-haspopup="false"
                                    aria-expanded="false"
                                >
                                    <i className="ph ph-bell" />
                                    <span className="badge bg-success pc-h-badge">3</span>
                                </a>
                                <div className="dropdown-menu dropdown-notification dropdown-menu-end pc-h-dropdown">
                                    <div className="dropdown-header d-flex align-items-center justify-content-between">
                                        <h5 className="m-0">Notifications</h5>
                                        <a href="#!" className="btn btn-link btn-sm">
                                            Mark all read
                                        </a>
                                    </div>
                                    <div
                                        className="dropdown-body text-wrap header-notification-scroll position-relative"
                                        style={{ maxHeight: "calc(100vh - 215px)" }}
                                    >
                                        <p className="text-span">Today</p>
                                        <div className="card bg-transparent mb-0">
                                            <div className="card-body">
                                                <div className="d-flex">
                                                    <div className="flex-shrink-0">
                                                        <img
                                                            className="img-radius avatar rounded-0"
                                                            src="../assets/images/user/avatar-1.png"
                                                            alt="Generic placeholder image"
                                                        />
                                                    </div>
                                                    <div className="flex-grow-1 ms-3">
                                                        <span className="float-end text-sm text-muted">
                                                            2 min ago
                                                        </span>
                                                        <h5 className="text-body mb-2">UI/UX Design</h5>
                                                        <p className="mb-0">
                                                            Lorem Ipsum has been the industry's standard dummy
                                                            text ever since the 1500s, when an unknown printer
                                                            took a galley of type and scrambled it to make a type
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card bg-transparent mb-0">
                                            <div className="card-body">
                                                <div className="d-flex">
                                                    <div className="flex-shrink-0">
                                                        <img
                                                            className="img-radius avatar rounded-0"
                                                            src="../assets/images/user/avatar-2.png"
                                                            alt="Generic placeholder image"
                                                        />
                                                    </div>
                                                    <div className="flex-grow-1 ms-3">
                                                        <span className="float-end text-sm text-muted">
                                                            1 hour ago
                                                        </span>
                                                        <h5 className="text-body mb-2">Message</h5>
                                                        <p className="mb-0">
                                                            Lorem Ipsum has been the industry's standard dummy
                                                            text ever since the 1500.
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-span">Yesterday</p>
                                        <div className="card bg-transparent mb-0">
                                            <div className="card-body">
                                                <div className="d-flex">
                                                    <div className="flex-shrink-0">
                                                        <img
                                                            className="img-radius avatar rounded-0"
                                                            src="../assets/images/user/avatar-3.png"
                                                            alt="Generic placeholder image"
                                                        />
                                                    </div>
                                                    <div className="flex-grow-1 ms-3">
                                                        <span className="float-end text-sm text-muted">
                                                            2 hour ago
                                                        </span>
                                                        <h5 className="text-body mb-2">Forms</h5>
                                                        <p className="mb-0">
                                                            Lorem Ipsum has been the industry's standard dummy
                                                            text ever since the 1500s, when an unknown printer
                                                            took a galley of type and scrambled it to make a type
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card bg-transparent mb-0">
                                            <div className="card-body">
                                                <div className="d-flex">
                                                    <div className="flex-shrink-0">
                                                        <img
                                                            className="img-radius avatar rounded-0"
                                                            src="../assets/images/user/avatar-4.png"
                                                            alt="Generic placeholder image"
                                                        />
                                                    </div>
                                                    <div className="flex-grow-1 ms-3">
                                                        <span className="float-end text-sm text-muted">
                                                            12 hour ago
                                                        </span>
                                                        <h5 className="text-body mb-2">Challenge invitation</h5>
                                                        <p className="mb-2">
                                                            <span className="text-dark">Jonny aber</span> invites
                                                            to join the challenge
                                                        </p>
                                                        <button className="btn btn-sm btn-outline-secondary me-2">
                                                            Decline
                                                        </button>
                                                        <button className="btn btn-sm btn-primary">
                                                            Accept
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card bg-transparent mb-0">
                                            <div className="card-body">
                                                <div className="d-flex">
                                                    <div className="flex-shrink-0">
                                                        <img
                                                            className="img-radius avatar rounded-0"
                                                            src="../assets/images/user/avatar-5.png"
                                                            alt="Generic placeholder image"
                                                        />
                                                    </div>
                                                    <div className="flex-grow-1 ms-3">
                                                        <span className="float-end text-sm text-muted">
                                                            5 hour ago
                                                        </span>
                                                        <h5 className="text-body mb-2">Security</h5>
                                                        <p className="mb-0">
                                                            Lorem Ipsum has been the industry's standard dummy
                                                            text ever since the 1500s, when an unknown printer
                                                            took a galley of type and scrambled it to make a type
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-center py-2">
                                        <a href="#!" className="link-danger">
                                            Clear all Notifications
                                        </a>
                                    </div>
                                </div>
                            </li>
                            <li className="dropdown pc-h-item header-user-profile">
                                <a
                                    className="pc-head-link dropdown-toggle arrow-none me-0"
                                    data-bs-toggle="dropdown"
                                    href="#"
                                    role="button"
                                    aria-haspopup="false"
                                    data-bs-auto-close="outside"
                                    aria-expanded="false"
                                >
                                    <i className="ph ph-user-circle" />
                                </a>
                                <div className="dropdown-menu dropdown-user-profile dropdown-menu-end pc-h-dropdown p-0 overflow-hidden">
                                    <div className="dropdown-header d-flex align-items-center justify-content-between bg-primary">
                                        <div className="d-flex my-2">
                                            <div className="flex-shrink-0">
                                                <img
                                                    src="../assets/images/user/avatar-2.png"
                                                    alt="user-image"
                                                    className="user-avatar wid-35"
                                                />
                                            </div>
                                            <div className="flex-grow-1 ms-3">
                                                <h6 className="text-white mb-1">User</h6>
                                                <span className="text-white text-opacity-75">
                                                    ramesh@tessolve.com
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="dropdown-body">
                                        <div
                                            className="profile-notification-scroll position-relative"
                                            style={{ maxHeight: "calc(100vh - 225px)" }}
                                        >
                                            <a href="#" className="dropdown-item">
                                                <span>
                                                    <i className="ph ph-gear align-middle me-2" />
                                                    <span>Settings</span>
                                                </span>
                                            </a>
                                            <a href="#" className="dropdown-item">
                                                <span>
                                                    <i className="ph ph-share-network align-middle me-2" />
                                                    <span>Share</span>
                                                </span>
                                            </a>
                                            <a href="#" className="dropdown-item">
                                                <span>
                                                    <i className="ph ph-lock-key align-middle me-2" />
                                                    <span>Change Password</span>
                                                </span>
                                            </a>
                                            <div className="d-grid my-2">
                                                <button className="btn btn-primary" onClick={() => logout()}>
                                                    {" "}
                                                    <i className="ph ph-sign-out align-middle me-2" />
                                                    Logout{" "}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </header>
            {/* [ Header ] end */}
        </>
    )
}

export default Header