import Breadcrumb from "./Breadcrumb";

function PageNotFound() {

    const list = [
        { type: "text", label: "Dashboard" },
    ];
    return (
        <>
            {/* [ Main Content ] start */}
            <div className="pc-container">
                <div className="pc-content">


                    <div className="d-flex flex-column align-items-center justify-content-center" style={{ height: '70vh' }}>
                        <h1 className="display-4 text-danger">404</h1>
                        <h3>Page Not Found</h3>
                        <p className="text-muted text-center" style={{ maxWidth: 400 }}>
                            The page you’re looking for doesn’t exist, was moved, or is temporarily unavailable.
                        </p>
                        <a href="/" className="text-primary mt-3">
                            Go Back Home
                        </a>
                    </div>
                </div>
            </div>
            {/* [ Main Content ] end */}
        </>
    )
}


export default PageNotFound