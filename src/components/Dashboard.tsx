import Breadcrumb from "./Breadcrumb";

function Dashboard() {

    const list = [
        { type: "text", label: "Dashboard" },
    ];
    return (
        <>
         {/* [ Main Content ] start */}
            <div className="pc-container">
                <div className="pc-content">
                    {/* [ breadcrumb ] start */}
                    {/* <Breadcrumb title="Dashboard" list={list} /> */}
                    <h3>Hi <span className="text-primary">User</span>, <small>Welcome back to Test Plan Portal ... !</small></h3>
                    <hr />

                    
                    {/* [ breadcrumb ] end */}
                    {/* [ Main Content ] start */}
                    <div className="row">
                        {/* [ sample-page ] start */}
                        <div className="col-sm-12">
                            <div className="card">
                                <div className="card-header">
                                    <h5>Dashboard</h5>
                                </div>
                                <div className="card-body">
                                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dicta
                                    odit ipsa accusantium tenetur aliquid laborum magnam culpa
                                    assumenda optio earum odio sed, architecto reprehenderit ad
                                    accusamus, natus quia, inventore adipisci.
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


export default Dashboard