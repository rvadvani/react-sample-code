function Footer() {
    return(
        <>
             <footer className="pc-footer">
    <div className="footer-wrapper container-fluid">
      <div className="row">
        <div className="col my-1">
          <p className="m-0">
            Developed By {" "}
            <a href="https://www.tessolve.com/" target="_blank">
              Tessolve Semiconductor Pvt Ltd
            </a>
          </p>
        </div>
        <div className="col-md-auto my-1">
          <ul className="list-inline footer-link mb-0">
            <li className="list-inline-item">
              <a href="/">Dashboard</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
        </>
    )
}

export default Footer