
import { useNavigate, Link } from "react-router-dom";
import ReorderableTable from "./ReorderableTable";



function FunctionSteps() {

    const navigate = useNavigate();

    const device_id = 1;
    const current_id = 1;
    const handleClick = (id: number) => {
        navigate(`/device/${device_id}/functions-list/${id}`);
    }


    const title = "Function Steps"
    const list = [
        { type: "link", label: "Home", path: "/" },
        { type: "link", label: "Devices", path: "/devices" },
        { type: "text", label: "Blocks" },
    ];
    return (
        <>
            {/* [ Main Content ] start */}
            <div className="pc-container">
                <div className="pc-content">

                    {/* <Breadcrumb title={title} list={list} /> */}

                    <button className="btn btn-primary float-end" onClick={() => handleClick(1)}><i className="ph ph-arrow-left"></i> Back</button>

                    <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
                        <li className="nav-item">
                            <Link
                                className="nav-link active"
                                to={`/device/${device_id}/function-steps/${current_id}/test-functions`}
                            >
                                Test Functions
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                className="nav-link"
                                to={`/device/${device_id}/function-steps/${current_id}/dependency-functions`}
                            >
                                Dependency Functions
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                className="nav-link"
                                to={`/device/${device_id}/function-steps/${current_id}/global-variables`}
                            >
                                Global Variables
                            </Link>
                        </li>
                    </ul>

                    <div className="col-sm-12">
                        <div className="card">
                            <div className="card-body pc-component">

                                <h5 className="mb-3">Test Functions Details</h5>


                                <div className="row">
                                    <div className="col-3">
                                        <div className="mb-3">
                                            <label className="form-label">Test ID</label>
                                            <input type="text" className="form-control" placeholder="Test ID" />
                                        </div>
                                    </div>
                                    <div className="col-3">
                                        <div className="mb-3">
                                            <label className="form-label">Test Name</label>
                                            <input type="text" className="form-control" placeholder="Test Name" />
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-2">
                                        <div className="mb-3">
                                            <label className="form-label">Low Limit</label>
                                            <input type="text" className="form-control" placeholder="Low Limit" />
                                        </div>
                                    </div>
                                    <div className="col-2">
                                        <div className="mb-3">
                                            <label className="form-label">High Limit</label>
                                            <input type="text" className="form-control" placeholder="High Limit" />
                                        </div>
                                    </div>
                                    <div className="col-2">
                                        <div className="mb-3">
                                            <label className="form-label">Limit</label>
                                            <input type="text" className="form-control" placeholder="Limit" />
                                        </div>
                                    </div>
                                    <div className="col-2">
                                        <div className="mb-3">
                                            <label className="form-label">Soft Bin</label>
                                            <input type="text" className="form-control" placeholder="Soft Bin" />
                                        </div>
                                    </div>
                                    <div className="col-2">
                                        <div className="mb-3">
                                            <label className="form-label">Hard Bin</label>
                                            <input type="text" className="form-control" placeholder="Hard Bin" />
                                        </div>
                                    </div>
                                </div>


                            </div>
                        </div>
                    </div>

                    {/* [ Main Content ] start */}
                    <div className="row">
                        
                        
                        <div className="col-sm-12">
            <div className="card">
              <div className="card-header">
                <button className="btn btn-primary float-end btn-sm"><i className="ph ph-plus"></i> Add Test Step</button>
                <h5>Test Steps</h5>
              </div>
              <div className="card-body">
                <div className="dt-responsive table-responsive">
                   <ReorderableTable />
                </div>
              </div>
            </div>
          </div>


                        {/* [ sample-page ] end */}
                    </div>
                    {/* [ Main Content ] end */}
                </div>
            </div>
            {/* [ Main Content ] end */}
        </>
    )
}


export default FunctionSteps