import React from "react";
import project from "../../assets/Images/banner/projects.jpeg";
import osta from "../../assets/Images/Projects/OSTA.jpg";
import insa from "../../assets/Images/Projects/INSA.jpg";
import mau from "../../assets/Images/Projects/MAU-1.jpg";
import bhu from "../../assets/Images/Projects/BHU.jpg";


function Projects() {
  return (
    <>
      <div
        data-aos="fade-up"
        className="banner-area"
        style={{
          backgroundImage: `url(${project})`,
        }}
      >
        <div className="banner-text">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="banner-heading" data-aos="fade-up">
                  <h1 className="banner-title">Projects</h1>
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb justify-content-center">
                      <li className="breadcrumb-item">
                        <a href="./index.html">Home</a>
                      </li>
                      <li className="breadcrumb-item">
                        <a href="./projects.html">Projects</a>
                      </li>
                    </ol>
                  </nav>
                </div>
              </div>
              {/* Col end */}
            </div>
            {/* Row end */}
          </div>
          {/* Container end */}
        </div>
        {/* Banner text end */}
      </div>
      {/* Banner area end */}

      <section
        id="main-container"
        className="main-container"
        data-aos="fade-up"
      >
        <div className="container" data-aos="fade-up">
          <div className="row">
            <div className="col-12">
              <div className="shuffle-btn-group text-center mb-4">
                <label className="active" htmlFor="all">
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="all"
                    value="all"
                    defaultChecked={true}
                  />
                  Show All
                </label>
                <label htmlFor="osta">
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="osta"
                    value="osta"
                  />
                  OSTA
                </label>
                <label htmlFor="bhu">
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="bhu"
                    value="bhu"
                  />
                  BHU
                </label>
                <label htmlFor="mau">
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="mau"
                    value="mau"
                  />
                  MAU
                </label>
                <label htmlFor="insa">
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="insa"
                    value="insa"
                  />
                  INSA
                </label>
              </div>
              {/* project filter end */}

              <div className="row shuffle-wrapper" data-aos="fade-up">
                <div className="col-1 shuffle-sizer" data-aos="fade-up"></div>

                {/* OSTA Project */}
                <div
                  className="col-lg-6 col-md-12 shuffle-item"
                  data-groups='["osta"]'
                >
                  <div className="row align-items-center mb-5">
                    <div className="col-md-6">
                      <div className="project-img-container shadow-lg rounded">
                        <a className="gallery-popup" href={osta}>
                          <img
                            className="img-fluid rounded"
                            src={osta}
                            alt="OSTA Headquarters"
                          />
                          <span className="gallery-icon">
                            <i className="fa fa-plus"></i>
                          </span>
                        </a>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h3 className="project-item-title">OSTA Headquarters</h3>
                      <p className="project-cat">OSTA</p>
                      <p>
                        The OSTA Headquarters is a state-of-the-art facility
                        designed to foster innovation and collaboration. It
                        features modern architecture and cutting-edge technology
                        to support its operations.
                      </p>
                    </div>
                  </div>
                </div>
                {/* shuffle item 1 end */}

                {/* BHU Project */}
                <div
                  className="col-lg-6 col-md-12 shuffle-item"
                  data-groups='["bhu"]'
                >
                  <div className="row align-items-center mb-5">
                    <div className="col-md-6">
                      <div className="project-img-container shadow-lg rounded">
                        <a className="gallery-popup" href={bhu}>
                          <img
                            className="img-fluid rounded"
                            src={bhu}
                            alt="Bule Hora University"
                          />
                          <span className="gallery-icon">
                            <i className="fa fa-plus"></i>
                          </span>
                        </a>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h3 className="project-item-title">
                        Bule Hora University
                      </h3>
                      <p className="project-cat">BHU</p>
                      <p>
                        Bule Hora University is a hub for academic excellence,
                        providing students with a conducive environment for
                        learning and research. The campus is equipped with
                        advanced facilities to support its mission.
                      </p>
                    </div>
                  </div>
                </div>
                {/* shuffle item 2 end */}

                {/* MAU Project */}
                <div
                  className="col-lg-6 col-md-12 shuffle-item"
                  data-groups='["mau"]'
                >
                  <div className="row align-items-center mb-5">
                    <div className="col-md-6">
                      <div className="project-img-container shadow-lg rounded">
                        <a className="gallery-popup" href={mau}>
                          <img
                            className="img-fluid rounded"
                            src={mau}
                            alt="Mekdela University"
                          />
                          <span className="gallery-icon">
                            <i className="fa fa-plus"></i>
                          </span>
                        </a>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h3 className="project-item-title">
                        Mekdela Amba University
                      </h3>
                      <p className="project-cat">MAU</p>
                      <p>
                        Mekdela University is a beacon of higher education,
                        offering a wide range of programs and fostering
                        innovation. Its infrastructure is designed to inspire
                        creativity and collaboration.
                      </p>
                    </div>
                  </div>
                </div>
                {/* shuffle item 3 end */}

                {/* INSA Project */}
                <div
                  className="col-lg-6 col-md-12 shuffle-item"
                  data-groups='["insa"]'
                >
                  <div className="row align-items-center mb-5">
                    <div className="col-md-6">
                      <div className="project-img-container shadow-lg rounded">
                        <a className="gallery-popup" href={insa}>
                          <img
                            className="img-fluid rounded"
                            src={insa}
                            alt="INSA Data Center"
                          />
                          <span className="gallery-icon">
                            <i className="fa fa-plus"></i>
                          </span>
                        </a>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h3 className="project-item-title">INSA Data Center</h3>
                      <p className="project-cat">INSA</p>
                      <p>
                        The INSA Data Center is a cutting-edge facility that
                        supports critical operations with robust infrastructure
                        and advanced security measures. It is a cornerstone of
                        technological innovation.
                      </p>
                    </div>
                  </div>
                </div>
                {/* shuffle item 4 end */}
              </div>
              {/* shuffle end */}
            </div>
          </div>
          {/* Content row end */}
        </div>
        {/* Container end */}
      </section>
    </>
  );
}

export default Projects;
