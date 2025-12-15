import React from "react";
import "./about.css";

export default function About() {
  return (
    <main>
      <section className="about-section py-5">
        <div className="container">
          <div className="row justify-content-center mb-3">
            <div className="col-md-8 text-center">
              <h1 className="display-6 fw-bold text-white mb-3 text-uppercase">
                about component
              </h1>

              <div className="decorative mx-auto " aria-hidden="true">
                <span className="line"></span>
                <i className="bi bi-star-fill mx-3 decorative-star"></i>
                <span className="line"></span>
              </div>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-md-10">
              <div className="row">
                <div className="col-md-6 mb-4 mb-md-0">
                  <p className="text-white ">
                    Freelancer is a free bootstrap theme created by Route. The
                    download includes the complete source files including HTML,
                    CSS, and JavaScript as well as optional SASS stylesheets for
                    easy customization.
                  </p>
                </div>
                <div className="col-md-6">
                  <p className="text-white ">
                    Freelancer is a free bootstrap theme created by Route. The
                    download includes the complete source files including HTML,
                    CSS, and JavaScript as well as optional SASS stylesheets for
                    easy customization.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
