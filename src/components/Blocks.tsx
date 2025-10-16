import { useNavigate, Link, useParams } from "react-router-dom";
import Breadcrumb from "./Breadcrumb";
import { useBlockStore } from "../stores/useBlockStore";
import { useDeviceStore } from "../stores/useDeviceStore";

function Blocks() {

    // const title = "Blocks"
    const list = [
        { type: "link", label: "Home", path: "/" },
        { type: "link", label: "Devices", path: "/devices" },
        { type: "text", label: "Blocks" },
    ];

    const { id } = useParams();
        

    const navigate = useNavigate();
    const { blocks, addBlock, removeBlock, clearBlocks } = useBlockStore();
    const { devices } = useDeviceStore()

    const currentDevice = devices.find((d) => d.__id == id);
    const title = `${currentDevice.name} (Serial No. ${currentDevice?.__id}) | Blocks`

    const device_id = currentDevice?.__id;
    const device_name = currentDevice?.name;
    const handleClick = (id: number) => {
        navigate(`/device/${device_id}/functions-list/${id}`);
    }

    const handleSave = () => {
        const newBlock = {
            __id: blocks.length + 1,
            device_id: device_id,
            name: `Block ${blocks.length >= 9 ? "0" : "00"}${blocks.length + 1}`,
            block: 50,
            test_function: 300,
            type: "40K",
            device: "Zustand Persist",
            created_at: "Jun 7",
        };

        addBlock(newBlock);
    };

    const handleSwitchDevice = (id: number) => {
        navigate(`/device/${id}`);
    }

    const filteredBlocks = blocks.filter((item) => item.device_id == device_id);

    console.log("blocks: ", blocks)
    console.log("filteredBlocks: ", filteredBlocks)


    return (
        <>

            <div
                id="exampleModalCenter"
                className="modal fade"
                tabIndex={-1}
                role="dialog"
                aria-labelledby="exampleModalCenterTitle"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-dialog-centered" role="document">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="exampleModalCenterTitle">
                                Add New Block
                            </h5>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            />
                        </div>
                        <div className="modal-body">
                            <div className="row mb-3">
                                <label htmlFor="inputEmail3" className="col-sm-3 col-form-label">
                                    Block Name
                                </label>
                                <div className="col-sm-9">
                                    <input type="email" className="form-control" id="inputEmail3" placeholder="Block Name" value={`Block ${blocks.length > 9 ? '0' : '00'}${blocks.length + 1}`} />
                                </div>
                            </div>

                        </div>
                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Close
                            </button>
                            <button type="button" className="btn btn-primary" onClick={handleSave} data-bs-dismiss="modal">
                                <i className="ph ph-check-circle"></i> Save changes
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* [ Main Content ] start */}
            <div className="pc-container">
                <div className="pc-content">
                    <div className="float-end">
                        <Link className="btn btn-primary" to="/devices"><i className="ph ph-arrow-left"></i> Back</Link>
                        <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModalCenter" style={{ marginLeft: 10 }}><i className="ph ph-plus"></i> Add New Block</button>
                        <div
                            className="btn-group"
                            role="group"
                            aria-label="Button group with nested dropdown"
                            style={{ marginLeft: 10 }}
                        >

                            <div className="btn-group" role="group">
                                <button
                                    id="btnGroupDrop1"
                                    type="button"
                                    className="btn btn-secondary dropdown-toggle"
                                    data-bs-toggle="dropdown"
                                    aria-haspopup="true"
                                    aria-expanded="false"
                                >
                                    <i className="ph ph-arrows-down-up"></i>{" "}
                                    Switch Device &nbsp;&nbsp;
                                </button>
                                <div className="dropdown-menu" aria-labelledby="btnGroupDrop1" style={{}}>
                                    {devices.map((item) => (
                                        <a className="dropdown-item" href="#!" onClick={() => handleSwitchDevice(item.__id)} style={{ backgroundColor: device_id == item.__id ? "#e4ebf5" : "" }} >
                                            <i className="ph ph-books text-primary"></i> {item.name}
                                        </a>
                                    ))}

                                </div>
                            </div>
                        </div>
                    </div>
                    <Breadcrumb title={title} list={list} />
                    <hr />
                    {/* [ Main Content ] start */}
                    <div className="row">



                        {/* [social-media section] start */}

                        {filteredBlocks.length > 0 ? (filteredBlocks.map((item) => (


                            <div className="col-md-12 col-xl-3" key={item.__id} style={{ cursor: "pointer" }} >
                                <div className="card card-social">
                                    <div className="card-body border-bottom" onClick={() => handleClick(item.__id)}>
                                        <div className="row align-items-center justify-content-center">
                                            <div className="col-auto">
                                                <i className="ph ph-desktop-tower text-primary f-36" />
                                            </div>
                                            <div className="col text-end">
                                                <h3>{item.name}</h3>
                                                <h5 className="text-success mb-0">
                                                    <span className="text-muted">{device_name}</span>
                                                </h5>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card-body">
                                        <div className="row align-items-center justify-content-center card-active">
                                            <div className="col-5">
                                                <h6 className="text-center m-b-10">
                                                    <span className="text-muted m-r-5">Test Functions:</span>{item.test_function}
                                                </h6>
                                                <div className="progress">
                                                    <div
                                                        className="progress-bar bg-brand-color-1"
                                                        role="progressbar"
                                                        style={{ width: "60%", height: 6 }}
                                                        aria-valuenow={60}
                                                        aria-valuemin={0}
                                                        aria-valuemax={100}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-5">
                                                <h6 className="text-center m-b-10">
                                                    <span className="text-muted m-r-5">Created On:</span>{item.created_at}
                                                </h6>
                                                <div className="progress">
                                                    <div
                                                        className="progress-bar bg-brand-color-2"
                                                        role="progressbar"
                                                        style={{ width: "45%", height: 6 }}
                                                        aria-valuenow={45}
                                                        aria-valuemin={0}
                                                        aria-valuemax={100}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-2">
                                                <button
                                                    id="btnGroupDrop1"
                                                    type="button"
                                                    className="btn btn-light"
                                                    data-bs-toggle="dropdown"
                                                    aria-haspopup="true"
                                                    aria-expanded="false"
                                                >
                                                    <span className="ph ph-dots-three-outline-vertical"></span>
                                                </button>
                                                <div className="dropdown-menu" aria-labelledby="btnGroupDrop1" style={{}}>
                                                    <a className="dropdown-item" href="#!" >
                                                        <i className="ph ph-pen text-warning"></i> Edit
                                                    </a>
                                                    <a className="dropdown-item" href="#!" onClick={handleSave}>
                                                        <i className="ph ph-copy text-primary"></i> Duplicate
                                                    </a>
                                                    <a className="dropdown-item" href="#!" onClick={() => removeBlock(item.__id)}>
                                                        <i className="ph ph-trash text-danger"></i> Delete
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        ))
                        ) : (
                            <div className="text-center py-5">
                                <h5 className="text-muted">No blocks available</h5>
                                <p className="text-muted"><a href="#exampleModalCenter" data-bs-toggle="modal">Click Here</a> to add new blocks to start tracking performance and test metrics.</p>
                            </div>
                        )}

                        {/* [social-media section] end */}


                        {/* [ sample-page ] end */}
                    </div>
                    {/* [ Main Content ] end */}
                </div>
            </div>
            {/* [ Main Content ] end */}
        </>
    )
}


export default Blocks