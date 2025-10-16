import React from "react";
import { Link } from "react-router-dom";

interface BreadcrumbItem {
  label: string;
  path?: string;
  type?: "link" | "text";
}

interface BreadcrumbProps {
  title: string;
  list: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ title, list }) => {
  return (
    <div className="page-header">
      <div className="page-block">
        <div className="row align-items-center">
          <div className="col-md-12">
            <div className="page-header-title">
              <h5 className="mb-0">{title}</h5>
            </div>
          </div>

          <div className="col-md-12">
            <ul className="breadcrumb mb-0">
              {list.map((item, index) => (
                <li
                  key={index}
                  className={`breadcrumb-item ${
                    item.type === "text" ? "active" : ""
                  }`}
                  aria-current={item.type === "text" ? "page" : undefined}
                >
                  {item.type === "link" ? (
                    <Link to={item.path || "#"}>{item.label}</Link>
                  ) : (
                    item.label
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Breadcrumb;
