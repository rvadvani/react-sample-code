import { Link } from "react-router-dom";


function Sidebar() {

    return (
        <>

            {/* [ Sidebar Menu ] start */}
            <nav className="pc-sidebar">
                <div className="navbar-wrapper">
                    <div className="m-header">
                        <a href="/" className="b-brand text-primary">
                            {/* ========   Change your logo from here   ============ */}
                            <img
                                src="/public/assets/images/logo/logo.png"
                                className="img-fluid logo-lg"
                                alt="logo"
                            />
                        </a>
                    </div>
                    <div className="navbar-content">
                        <ul className="pc-navbar">
                            <li className="pc-item pc-caption">
                                <label data-i18n="Navigation">Navigation</label>
                            </li>
                            <li className="pc-item">
                                <Link to="/" className="pc-link">
                                    <span className="pc-micon">
                                        <i className="ph ph-house-line" />
                                    </span>
                                    <span className="pc-mtext" data-i18n="Dashboard">
                                        Dashboard
                                    </span>
                                </Link>
                            </li>
                            <li className="pc-item">
                                <Link to="/devices" className="pc-link">
                                    <span className="pc-micon">
                                        <i className="ph ph-desktop" />
                                    </span>
                                    <span className="pc-mtext" data-i18n="Sample Page">
                                        Devices
                                    </span>
                                </Link>
                            </li>
                            {/* <li className="pc-item pc-caption">
                                <label data-i18n="UI Components">Users & Permissions</label>
                                <i className="ph ph-pencil-ruler" />
                            </li>
                            <li className="pc-item">
                                <Link to="/users" className="pc-link">
                                    <span className="pc-micon">
                                        <i className="ph ph-palette" />
                                    </span>
                                    <span className="pc-mtext">Users</span>
                                </Link>
                            </li>
                            <li className="pc-item">
                                <Link to="/permissions" className="pc-link">
                                    <span className="pc-micon">
                                        <i className="ph ph-text-aa" />
                                    </span>
                                    <span className="pc-mtext">Permissions</span>
                                </Link>
                            </li> */}
                          
                            {/* <li className="pc-item pc-hasmenu">
                                <a href="#!" className="pc-link">
                                    <span className="pc-micon">
                                        {" "}
                                        <i className="ph ph-tree-structure" />{" "}
                                    </span>
                                    <span className="pc-mtext" data-i18n="Menu levels">
                                        Menu levels
                                    </span>
                                    <span className="pc-arrow">
                                        <i className="ti ti-chevron-right" />
                                    </span>
                                </a>
                                <ul className="pc-submenu">
                                    <li className="pc-item">
                                        <a className="pc-link" href="#!" data-i18n="Level 2.1">
                                            Level 2.1
                                        </a>
                                    </li>
                                    <li className="pc-item pc-hasmenu">
                                        <a href="#!" className="pc-link">
                                            <span data-i18n="Level 2.2">Level 2.2</span>
                                            <span className="pc-arrow">
                                                <i className="ti ti-chevron-right" />
                                            </span>
                                        </a>
                                        <ul className="pc-submenu">
                                            <li className="pc-item">
                                                <a className="pc-link" href="#!" data-i18n="Level 3.1">
                                                    Level 3.1
                                                </a>
                                            </li>
                                            <li className="pc-item">
                                                <a className="pc-link" href="#!" data-i18n="Level 3.2">
                                                    Level 3.2
                                                </a>
                                            </li>
                                            <li className="pc-item pc-hasmenu">
                                                <a href="#!" className="pc-link">
                                                    <span data-i18n="Level 3.3">Level 3.3</span>
                                                    <span className="pc-arrow">
                                                        <i className="ti ti-chevron-right" />
                                                    </span>
                                                </a>
                                                <ul className="pc-submenu">
                                                    <li className="pc-item">
                                                        <a className="pc-link" href="#!" data-i18n="Level 4.1">
                                                            Level 4.1
                                                        </a>
                                                    </li>
                                                    <li className="pc-item">
                                                        <a className="pc-link" href="#!" data-i18n="Level 4.2">
                                                            Level 4.2
                                                        </a>
                                                    </li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </li>
                                    <li className="pc-item pc-hasmenu">
                                        <a href="#!" className="pc-link">
                                            <span data-i18n="Level 2.3">Level 2.3</span>
                                            <span className="pc-arrow">
                                                <i className="ti ti-chevron-right" />
                                            </span>
                                        </a>
                                        <ul className="pc-submenu">
                                            <li className="pc-item">
                                                <a className="pc-link" href="#!" data-i18n="Level 3.1">
                                                    Level 3.1
                                                </a>
                                            </li>
                                            <li className="pc-item">
                                                <a className="pc-link" href="#!" data-i18n="Level 3.2">
                                                    Level 3.2
                                                </a>
                                            </li>
                                            <li className="pc-item pc-hasmenu">
                                                <a href="#!" className="pc-link">
                                                    <span data-i18n="Level 3.3">Level 3.3</span>
                                                    <span className="pc-arrow">
                                                        <i className="ti ti-chevron-right" />
                                                    </span>
                                                </a>
                                                <ul className="pc-submenu">
                                                    <li className="pc-item">
                                                        <a className="pc-link" href="#!" data-i18n="Level 4.1">
                                                            Level 4.1
                                                        </a>
                                                    </li>
                                                    <li className="pc-item">
                                                        <a className="pc-link" href="#!" data-i18n="Level 4.2">
                                                            Level 4.2
                                                        </a>
                                                    </li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                            </li> */}
                            {/* <li className="pc-item">
                                <a href="../other/sample-page.html" className="pc-link">
                                    <span className="pc-micon">
                                        <i className="ph ph-desktop" />
                                    </span>
                                    <span className="pc-mtext" data-i18n="Sample Page">
                                        Sample page
                                    </span>
                                </a>
                            </li> */}
                        </ul>
                       
                    </div>
                </div>
            </nav>
            {/* [ Sidebar Menu ] end */}
        </>
    )
}

export default Sidebar