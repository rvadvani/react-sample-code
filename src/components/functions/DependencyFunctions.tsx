
import { useNavigate, Link } from "react-router-dom";



function DependencyFunctions() {

    const navigate = useNavigate();

    const device_id = 1;
    const current_id = 1;
    const handleClick = (id: number) => {
        navigate(`/device/${device_id}/functions/${id}`);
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

                    <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
        <li className="nav-item">
          <Link
            className="nav-link "
            to={`/device/${device_id}/function-steps/${current_id}/test-functions`}
          >
            Test Functions
          </Link>
        </li>
        <li className="nav-item">
          <Link
            className="nav-link active"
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

         <h5 className="mb-3">Dependency Functions</h5>
          <p className="mb-0">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. It has survived not
            only five centuries, but also the leap into electronic typesetting,
            remaining essentially unchanged.
          </p>
      
    
    </div>
  </div>
</div>

                    {/* [ Main Content ] start */}
                    <div className="row">
                        {/* [ sample-page ] start */}
                        <div className="col-sm-12">
                            <div className="card">
                                <div className="card-header">
                                    <h5>Hello card</h5>
                                </div>
                                <div className="card-body">
                                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dicta
                                    odit ipsa accusantium tenetur aliquid laborum magnam culpa
                                    assumenda optio earum odio sed, architecto reprehenderit ad
                                    accusamus, natus quia, inventore adipisci.
                                </div>
                            </div>
                        </div>           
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


export default DependencyFunctions