import { useNavigate } from "react-router-dom"

function LoginPage() {
    const navigate = useNavigate();
    const getLogin = () => {
        navigate("/devices")
    }
    return (
        <>
            <div className="auth-main">
  <div className="auth-wrapper v1">
    <div className="auth-form">
      <div className="position-relative my-5">
        <div className="auth-bg">
          <span className="r" />
          <span className="r s" />
          <span className="r s" />
          <span className="r" />
        </div>
        <div className="card mb-0">
          <div className="card-body">
            <div className="text-center">
              <a href="#">
                <img src="/public/assets/images/logo/logo.png" alt="img" style={{ width: "100%" }} />
              </a>
            </div>
            <h4 className="text-center f-w-500 mt-4 mb-3">Login</h4>
            <div className="form-group mb-3">
              <input
                type="email"
                className="form-control"
                id="floatingInput"
                placeholder="Email Address"
                value={"admin"}
              />
            </div>
            <div className="form-group mb-3">
              <input
                type="password"
                className="form-control"
                id="floatingInput1"
                placeholder="Password"
                value={"Password"}
              />
            </div>
            <div className="d-flex mt-1 justify-content-between align-items-center">
              <div className="form-check">
                <input
                  className="form-check-input input-primary"
                  type="checkbox"
                  id="customCheckc1"
                  defaultChecked=""
                />
                <label
                  className="form-check-label text-muted"
                  htmlFor="customCheckc1"
                >
                  Remember me?
                </label>
              </div>
              <h6 className="text-secondary f-w-400 mb-0">Forgot Password?</h6>
            </div>
            <div className="text-center mt-4">
              <button type="button" className="btn btn-primary shadow" onClick={() => getLogin()} style={{ padding: "10px 108px" }}>
                Login
              </button>
            </div>
            <div className="d-flex justify-content-between align-items-end mt-4">
              <h6 className="f-w-500 mb-0">Don't have an Account?</h6>
              <a href="#" className="link-primary">
                Create Account
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

        </>
    )

}

export default LoginPage