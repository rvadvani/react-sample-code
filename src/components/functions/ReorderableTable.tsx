import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useTestStepStore } from "../../stores/useTestStepsStore";


function getRandomIntInclusive(min: number, max: number): number {
    const minCeil = Math.ceil(min);
    const maxFloor = Math.floor(max);
    return Math.floor(Math.random() * (maxFloor - minCeil + 1)) + minCeil;
}


const ReorderableTable = (req: any) => {
    const { test_steps, addTestStep, removeTestStep } = useTestStepStore();

    
    const filteredTestSteps = test_steps.filter(
        (item) => item.test_id == req.testID
    );

    const [rows, setRows] = useState(filteredTestSteps);
    const [editRowId, setEditRowId] = useState(0);

    const handleDragEnd = (result) => {
        if (!result.destination) return;

        const updated = Array.from(rows);
        const [movedItem] = updated.splice(result.source.index, 1);
        updated.splice(result.destination.index, 0, movedItem);

        setRows(updated);
    };

    const handleAddStep = () => {
        const newTestStep = {
            __id: test_steps.length + 1,
            test_id: req.testID,
            name: `Test Step ${test_steps.length >= 9 ? "0" : "00"}${test_steps.length + 1}`,
            position: `Sub Action ${test_steps.length >= 9 ? "0" : "00"}${test_steps.length + 1}`,
            created_at: "Sept 25"
        }

        addTestStep(newTestStep);
    }

    const labels = ['Result STR', 'Site', 'Assign', 'Int', 'Sink', 'Normal', 'Current'];

    // Utility to shuffle array (Fisher–Yates)
    const shuffleArray = <T,>(array: T[]): T[] => {
        const arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    };


   


    return (
        <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="table-body">
                {(provided) => (
                    <table
                        id="reorder-rows"
                        className="table"
                        style={{ marginBottom: 0 }}
                    >
                        <thead>
                            <tr style={{ backgroundColor: "#1e2d777a" }}>
                                <th style={{ color: "#fff" }}>#</th>
                                <th style={{ color: "#fff" }}>Action</th>
                                <th style={{ color: "#fff" }}>Sub Action</th>
                                <th style={{ color: "#fff" }}>Pin/Group</th>
                                <th style={{ color: "#fff" }}>Resource</th>
                                <th style={{ color: "#fff" }}>Force Voltage</th>
                                <th style={{ color: "#fff" }}>Voltage Range</th>
                                <th style={{ color: "#fff" }}>Current Range</th>
                                <th style={{ color: "#fff" }}>Sink Current</th>
                                <th style={{ color: "#fff", cursor: "pointer", backgroundColor: "#535873", textAlign: "right" }}  onClick={handleAddStep}> <i className="ph ph-plus"></i> Test Steps</th>
                            </tr>
                        </thead>

                        <tbody
                            ref={provided.innerRef}
                            {...provided.droppableProps}
                        >
                            {rows.length > 0 ? (rows.map((row, index) => (
                                <Draggable key={row.__id} draggableId={row.__id} index={index}>
                                    {(provided, snapshot) => (
                                        <tr
                                            ref={provided.innerRef}
                                            {...provided.draggableProps}
                                            {...provided.dragHandleProps}
                                            style={{
                                                ...provided.draggableProps.style,
                                                background: snapshot.isDragging ? "#f0f0f0" : "",
                                                cursor: "grab",
                                                backgroundColor: "#9da4c37a"
                                            }}
                                        >
                                            <td>
                                                <span className="ph ph-dots-six-vertical"></span>
                                                {row.__id}
                                            </td>
                                            <td>
                                                {editRowId === row.__id ? (<select className="form-control form-control-sm" style={{ width: 120 }}>
                                                    <option value="">{row.name}</option>
                                                </select>) : (
                                                    row.name
                                                )}
                                            </td>

                                            <td>
                                                {editRowId === row.__id ? (<select className="form-control form-control-sm" style={{ width: 120 }}>
                                                    <option value="">{row.position}</option>
                                                </select>) : (
                                                    row.position
                                                )}
                                            </td>

                                            <td>
                                                {editRowId === row.__id ? (<input type="text" className="form-control form-control-sm" placeholder={"Pin/Group"} />) : ("Pin/Group")}
                                            </td>
                                            <td>
                                                {editRowId === row.__id ? (<input type="text" className="form-control form-control-sm" placeholder={"Resource"} />) : ("Resource")}
                                            </td>
                                            <td>
                                                {editRowId === row.__id ? (<input type="text" className="form-control form-control-sm" placeholder={"Force Voltage"} />) : ("Force Voltage")}
                                            </td>
                                            <td>
                                                {editRowId === row.__id ? (<input type="text" className="form-control form-control-sm" placeholder={"Voltage Range"} />) : ("Voltage Range")}
                                            </td>
                                            <td>
                                                {editRowId === row.__id ? (<input type="text" className="form-control form-control-sm" placeholder={"Current Range"} />) : ("Current Range")}
                                            </td><td>
                                                {editRowId === row.__id ? (<input type="text" className="form-control form-control-sm" placeholder={"Sink Current"} />) : ("Sink Current")}
                                            </td>
                                            <td align="right">

                                                {editRowId === row.__id ? (
                                                    <div className="btn-group" role="group">
                                                        <button type="button" className="btn btn-secondary btn-sm btn-shadow" onClick={() => setEditRowId(0)}>
                                                            <i className="ph ph-floppy-disk"></i> Save
                                                        </button>
                                                        <button type="button" className="btn btn-secondary btn-sm btn-shadow" onClick={() => setEditRowId(0)}>
                                                            <i className="ph ph-x"></i> Discard
                                                        </button>
                                                    </div>
                                                ) : (


                                                    <>
                                                        <button
                                                            id="btnGroupDrop1"
                                                            type="button"
                                                            className="btn btn-default btn-sm "
                                                            data-bs-toggle="dropdown"
                                                            aria-haspopup="true"
                                                            aria-expanded="false"
                                                        >
                                                            <span className="ph ph-dots-three-outline-vertical"></span>
                                                        </button>
                                                        <div className="dropdown-menu" aria-labelledby="btnGroupDrop1">

                                                            <a className="dropdown-item" href="#!" onClick={() => setEditRowId(row.__id)}>
                                                                <i className="ph ph-pen text-warning"></i> Edit
                                                            </a>
                                                            <a className="dropdown-item" href="#!" onClick={handleAddStep}>
                                                                <i className="ph ph-copy text-primary"></i>Duplicate
                                                            </a>
                                                            <a className="dropdown-item" href="#!" onClick={() => removeTestStep(row.__id)}>
                                                                <i className="ph ph-trash text-danger"></i>Delete
                                                            </a>
                                                        </div>
                                                    </>

                                                )}


                                            </td>

                                        </tr>
                                    )}
                                </Draggable>
                            ))
                        ):(<tr>
                            <td colSpan={10} style={{ textAlign: "center"}}><strong>No Test Steps Available</strong>, <a href="#" onClick={handleAddStep}>Click Here</a> to add new test steps to start tracking performance and test metrics.</td>
                        </tr>)}
                            {provided.placeholder}
                        </tbody>
                    </table>
                )}
            </Droppable>
        </DragDropContext>
    );
};

export default ReorderableTable;
