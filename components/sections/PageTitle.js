import Link from "next/link";
import React from "react";

const PageTitle = (props) => {
  return (
    <section className="page-title">
      <div className="container">
        <div className="title-wrapper text-center d-lg-flex align-items-center justify-content-between">
          <h1 className="title">{props.pageName}</h1>
          <ul className="innerpage-breadcrumb">
            <li>
              <Link href="/">მთავარი</Link>
            </li>
            <li>{props.pageName}</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default PageTitle;
