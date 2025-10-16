

import { useNavigate, Link, useParams } from "react-router-dom";
import Breadcrumb from "./Breadcrumb";
import ReorderableTable from "./functions/ReorderableTable";
import React, { useState } from "react";
import { useFunctionsListStore } from "../stores/useFunctionsListStore";
import { useTestStepStore } from "../stores/useTestStepsStore";
import { useBlockStore } from "../stores/useBlockStore";
import { useDeviceStore } from "../stores/useDeviceStore";


const FunctionsList = () => {




    const { id, device_id } = useParams();

    const current_id = id

    const navigate = useNavigate();

    const [expandedRow, setExpandedRow] = useState<number | null>(null);
    const [editRowId, setEditRowId] = useState(0);

    const toggleRow = (id: number) => {
        setExpandedRow(expandedRow === id ? null : id);
    };

    const handleClickGoBack = (id: number) => {
        navigate(`/device/${id}`);
    }

    const { function_lists, addFunctionsList, removeFunctionsList, clearFunctionsLists } = useFunctionsListStore();
    const { test_steps, addTestStep } = useTestStepStore();
    const { blocks, addBlock } = useBlockStore();
    const { devices } = useDeviceStore();

    const currentBlock = blocks.find((d) => d.__id == id);
    const currentDevice = devices.find((d) => d.__id == device_id);

    const title = `${currentDevice?.name} (Serial No. ${currentDevice?.__id}) | ${currentBlock?.name} | Test Functions`

    const list = [
        { type: "link", label: "Home", path: "/" },
        { type: "link", label: "Devices", path: "/devices" },
        { type: "link", label: "Blocks", path: `/device/${device_id}` },
        { type: "text", label: "Test Functions" },
    ];

    function getRandomIntInclusive(min: number, max: number): number {
        const minCeil = Math.ceil(min);
        const maxFloor = Math.floor(max);
        return Math.floor(Math.random() * (maxFloor - minCeil + 1)) + minCeil;
    }

    const handleSave = () => {
        const newFunctionsList = {
            __id: function_lists.length + 1,
            test_id: current_id,
            name: `Test Function Name ${function_lists.length >= 9 ? "0" : "00"}${function_lists.length + 1}`,
            low: getRandomIntInclusive(10, 99),
            limit: getRandomIntInclusive(10, 99),
            high: getRandomIntInclusive(10, 99),
            soft: getRandomIntInclusive(10, 99),
            hard: getRandomIntInclusive(10, 99),
            created_at: "Aug 16"
        };

        addFunctionsList(newFunctionsList);
    };

    const handleAddBlock = () => {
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
        navigate(`/device/${device_id}`);
    };

    const handleAddStep = () => {
        const newTestStep = {
            __id: test_steps.length + 1,
            name: `Test Step ${test_steps.length >= 9 ? "0" : "00"}${test_steps.length + 1}`,
            position: `Sub Action ${test_steps.length >= 9 ? "0" : "00"}${test_steps.length + 1}`,
            created_at: "Sept 25"
        }

        addTestStep(newTestStep);
    }

    const handleSwitchBlock = (id: number) => {
        navigate(`/device/${device_id}/functions-list/${id}`);
    }

    const filteredList = function_lists.filter(
        (item) => item.test_id == current_id
    );

    const filteredBlocks = blocks.filter(
        (item) => item.device_id == device_id
    )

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
                                Add New Test Function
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
                                <label htmlFor="inputEmail3" className="col-sm-4 col-form-label">
                                    Test ID
                                </label>
                                <div className="col-sm-8">
                                    <input type="email" className="form-control" id="inputEmail3" placeholder="Test ID" value={`${function_lists.length + 1}`} />
                                </div>
                            </div>
                            <div className="row mb-3">
                                <label htmlFor="inputEmail3" className="col-sm-4 col-form-label">
                                    Test Function Name
                                </label>
                                <div className="col-sm-8">
                                    <input type="email" className="form-control" id="inputEmail3" placeholder="Test Function Name" value={`Test Function Name ${function_lists.length > 9 ? '0' : '00'}${function_lists.length + 1}`} />
                                </div>
                            </div>
                            <div className="row mb-3">
                                <label htmlFor="inputEmail3" className="col-sm-4 col-form-label">
                                    Low Limit
                                </label>
                                <div className="col-sm-8">
                                    <input type="email" className="form-control" id="inputEmail3" placeholder="Low Limit" value={getRandomIntInclusive(10, 99)} />
                                </div>
                            </div>
                            <div className="row mb-3">
                                <label htmlFor="inputEmail3" className="col-sm-4 col-form-label">
                                    Limit
                                </label>
                                <div className="col-sm-8">
                                    <input type="email" className="form-control" id="inputEmail3" placeholder="Limit" value={getRandomIntInclusive(10, 99)} />
                                </div>
                            </div>
                            <div className="row mb-3">
                                <label htmlFor="inputEmail3" className="col-sm-4 col-form-label">
                                    High Limit
                                </label>
                                <div className="col-sm-8">
                                    <input type="email" className="form-control" id="inputEmail3" placeholder="High Limit" value={getRandomIntInclusive(10, 99)} />
                                </div>
                            </div>
                            <div className="row mb-3">
                                <label htmlFor="inputEmail3" className="col-sm-4 col-form-label">
                                    Soft Bin
                                </label>
                                <div className="col-sm-8">
                                    <input type="email" className="form-control" id="inputEmail3" placeholder="Soft Bin" value={getRandomIntInclusive(10, 99)} />
                                </div>
                            </div>
                            <div className="row mb-3">
                                <label htmlFor="inputEmail3" className="col-sm-4 col-form-label">
                                    Hard Bin
                                </label>
                                <div className="col-sm-8">
                                    <input type="email" className="form-control" id="inputEmail3" placeholder="Hard Bin" value={getRandomIntInclusive(10, 99)} />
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


            <div
                id="exampleModalCenterViva"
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
                                Add Test Step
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
                                <label htmlFor="inputEmail3" className="col-sm-4 col-form-label">
                                    Select Test Function
                                </label>
                                <div className="col-sm-8">
                                    <select className="form-control" id="inputEmail3">
                                        <option value="">Select Test Function</option>
                                        {function_lists.map((item) => (
                                            <option value={item.__id}>{item.name}</option>
                                        ))}
                                    </select>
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
                            <button type="button" className="btn btn-primary" onClick={handleAddStep} data-bs-dismiss="modal">
                                <i className="ph ph-check-circle"></i> Add Test Step
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div
                id="exampleModalCenterBlock"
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
                            <button type="button" className="btn btn-primary" onClick={handleAddBlock} data-bs-dismiss="modal">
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
                        <button className="btn btn-primary" onClick={() => handleClickGoBack(device_id)}><i className="ph ph-arrow-left"></i> Back</button>
                        <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModalCenter" style={{ marginLeft: 10 }}><i className="ph ph-plus"></i> Add New Test Function</button>
                        <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModalCenterBlock" style={{ marginLeft: 10 }}><i className="ph ph-plus"></i> Add New Block</button>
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
                                    Switch Block &nbsp;&nbsp;
                                </button>
                                <div className="dropdown-menu" aria-labelledby="btnGroupDrop1" style={{}}>
                                    {filteredBlocks.map((item) => (
                                        <a className="dropdown-item" href="#!" onClick={() => handleSwitchBlock(item.__id)} style={{ backgroundColor: current_id == item.__id ? "#e4ebf5" : "" }} >
                                            <i className="ph ph-books text-primary"></i> {item.name}
                                        </a>
                                    ))}

                                </div>
                            </div>
                        </div>
                    </div>
                    <Breadcrumb title={title} list={list} />
                    <hr />

                    <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
                        <li className="nav-item">
                            <Link
                                className="nav-link active"
                                to={`/device/${device_id}/functions-list/${current_id}`}
                            >
                                <i className="ph ph-file-text"></i> Test Functions
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                className="nav-link"
                                to={`/device/${device_id}/functions-list/${current_id}`}
                            >
                                <i className="ph ph-file-code"></i> Dependency Functions
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                className="nav-link"
                                to={`/device/${device_id}/functions-list/${current_id}`}
                            >
                                <i className="ph ph-file-cloud"></i> Global Variables
                            </Link>
                        </li>
                    </ul>
                    {/* [ Main Content ] start */}
                    {filteredList.length > 0 ? (
                        <div className="row">

                            <div className="col-sm-12">
                                <div className="card User-Activity table-card">
                                    <div className="card-header">
                                        {/* <button className="btn btn-primary float-end" data-bs-toggle="modal" data-bs-target="#exampleModalCenterViva" style={{ marginLeft: 10 }}><i className="ph ph-plus"></i> Add Test Steps</button> */}
                                        <div className="input-group mb-3 float-end" style={{ width: 340 }}>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Search Test ID / Test Name"
                                                aria-label="Search Test ID / Test Name"
                                                aria-describedby="button-addon2"
                                            />
                                            <button
                                                className="btn btn-secondary"
                                                type="button"
                                                id="button-addon2"
                                            >
                                                <i className="ph ph-magnifying-glass"></i> Search
                                            </button>
                                        </div>

                                        <h5>Test Functions </h5>
                                        <p>The Test Function List displays all defined test functions with their limits, thresholds, and configuration details for each test ID.</p>
                                    </div>
                                    <div className="card-body">




                                        <div className="">
                                            <table
                                                className={editRowId === 0 ? "table mb-0" : "table table-hover mb-0"}
                                            >
                                                <thead>
                                                    <tr style={{ backgroundColor: "#405265" }}>
                                                        <th style={{ color: "#fff" }}>Test ID</th>
                                                        <th style={{ color: "#fff" }}>Test Function Name</th>
                                                        <th style={{ color: "#fff" }}>Low Limit</th>
                                                        <th style={{ color: "#fff" }}>Limit</th>
                                                        <th style={{ color: "#fff" }}>High Limit</th>
                                                        <th style={{ color: "#fff" }}>Soft Bin</th>
                                                        <th style={{ color: "#fff" }}>Hard Bin</th>
                                                        <th style={{ textAlign: "right", color: "#fff" }}>Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {filteredList.map((item) => (
                                                        <React.Fragment key={item.__id}>
                                                            <tr style={{ cursor: "pointer" }}>
                                                                <td>

                                                                    {editRowId === item.__id ? (
                                                                        <input type="text" className="form-control" value={item.__id} style={{ width: 100 }} />
                                                                    ) : (
                                                                        <>
                                                                            <i className="ph ph-dots-six-vertical"></i> {item.__id}
                                                                        </>
                                                                    )}
                                                                </td>
                                                                <td>
                                                                    {editRowId === item.__id ? (
                                                                        <input type="text" className="form-control" value={item.name} style={{ width: 100 }} />
                                                                    ) : (
                                                                        item.name
                                                                    )}
                                                                </td>
                                                                <td>
                                                                    {editRowId === item.__id ? (
                                                                        <input type="text" className="form-control" value={item.low} style={{ width: 100 }} />
                                                                    ) : (
                                                                        item.low
                                                                    )}
                                                                </td>
                                                                <td>
                                                                    {editRowId === item.__id ? (
                                                                        <input type="text" className="form-control" value={item.limit} style={{ width: 100 }} />
                                                                    ) : (
                                                                        item.limit
                                                                    )}
                                                                </td>
                                                                <td>
                                                                    {editRowId === item.__id ? (
                                                                        <input type="text" className="form-control" value={item.high} style={{ width: 100 }} />
                                                                    ) : (
                                                                        item.high
                                                                    )}
                                                                </td>
                                                                <td>
                                                                    {editRowId === item.__id ? (
                                                                        <input type="text" className="form-control" value={item.soft} style={{ width: 100 }} />
                                                                    ) : (
                                                                        item.soft
                                                                    )}
                                                                </td>
                                                                <td>
                                                                    {editRowId === item.__id ? (
                                                                        <input type="text" className="form-control" value={item.hard} style={{ width: 100 }} />
                                                                    ) : (
                                                                        item.hard
                                                                    )}
                                                                </td>
                                                                <td align="right">

                                                                    {editRowId === item.__id ? (
                                                                        <div className="btn-group" role="group">
                                                                            <button type="button" className="btn btn-secondary btn-shadow" onClick={() => setEditRowId(0)}>
                                                                                <i className="ph ph-floppy-disk"></i> Save
                                                                            </button>
                                                                            <button type="button" className="btn btn-secondary btn-shadow" onClick={() => setEditRowId(0)}>
                                                                                <i className="ph ph-x"></i> Discard
                                                                            </button>
                                                                        </div>

                                                                    ) : (
                                                                        <div
                                                                            className="btn-group"
                                                                            role="group"
                                                                            aria-label="Button group with nested dropdown"
                                                                        >
                                                                            <button
                                                                                className="btn btn-secondary btn-shadow"

                                                                                onClick={() => toggleRow(item.__id)} >
                                                                                <i className="ph ph-eye"></i>{" "}
                                                                                {expandedRow === item.__id ? "Hide" : "View"}
                                                                            </button>
                                                                            <div className="btn-group" role="group">
                                                                                <button
                                                                                    id="btnGroupDrop1"
                                                                                    type="button"
                                                                                    className="btn btn-secondary dropdown-toggle"
                                                                                    data-bs-toggle="dropdown"
                                                                                    aria-haspopup="true"
                                                                                    aria-expanded="false"
                                                                                >
                                                                                    {/* <span className="ph ph-dots-three-outline-vertical"></span> */}
                                                                                </button>
                                                                                <div className="dropdown-menu" aria-labelledby="btnGroupDrop1" style={{}}>
                                                                                    <a className="dropdown-item" href="#!" onClick={() => setEditRowId(item.__id)}>
                                                                                        <i className="ph ph-pen text-warning"></i> Edit
                                                                                    </a>
                                                                                    <a className="dropdown-item" href="#!" onClick={handleSave}>
                                                                                        <i className="ph ph-copy text-primary"></i> Duplicate
                                                                                    </a>
                                                                                    <a className="dropdown-item" href="#!" onClick={() => removeFunctionsList(item.__id)}>
                                                                                        <i className="ph ph-trash text-danger"></i> Delete
                                                                                    </a>
                                                                                </div>
                                                                            </div>
                                                                        </div>


                                                                    )}


                                                                </td>
                                                            </tr>

                                                            {/* Collapsible Row */}
                                                            {expandedRow === item.__id && (
                                                                <tr style={{ boxShadow: "rgba(0, 0, 0, 0.15) 0px 0px 4rem" }}>
                                                                    <td colSpan={8} style={{ margin: 0, padding: 0 }}>
                                                                        <>

                                                                            <div>
                                                                                <ReorderableTable key={test_steps.length} testID={item.__id} />
                                                                            </div>
                                                                        </>

                                                                    </td>
                                                                </tr>
                                                            )}
                                                        </React.Fragment>
                                                    ))}

                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>




                            {/* [ sample-page ] end */}
                        </div>
                    ) : (
                        <div className="text-center py-5">
                            <h5 className="text-muted">No test function available</h5>
                            <p className="text-muted"><a href="#exampleModalCenter" data-bs-toggle="modal">Click Here</a> to add new test functions to start tracking performance and test metrics.</p>
                        </div>
                    )}
                    {/* [ Main Content ] end */}
                </div>
            </div>
            {/* [ Main Content ] end */}
        </>
    )
}


export default FunctionsList