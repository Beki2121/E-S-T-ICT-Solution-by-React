import React from "react";
import ciscoLogo from "../../assets/Images/clients/Cisco.png";
import huaweiLogo from "../../assets/images/clients/Huawei.jpeg";
import microsoftLogo from "../../assets/images/clients/Microsoft.jpg";
import vmwarLogo from "../../assets/images/clients/VMwar.jpeg";
import fortinetLogo from "../../assets/images/clients/fortinet.jpg";
import dellEmcLogo from "../../assets/images/clients/Dell-EMC.jpeg";
import hpeLogo from "../../assets/images/clients/Hewlett_Packard_Enterprise.png";
import juniperLogo from "../../assets/images/clients/Juniper.jpeg";
import apcLogo from "../../assets/images/clients/APC.jpeg";
import hikvisionLogo from "../../assets/images/clients/Hikvision.jpeg";
import dahuaLogo from "../../assets/images/clients/dahua.jpeg";
import telecomIndustry from "../../assets/images/industries/download.jpeg";
import bankingIndustry from "../../assets/images/industries/download (1).jpeg";
import healthcareIndustry from "../../assets/images/industries/images.jpeg";
import governmentIndustry from "../../assets/images/industries/download (2).jpeg";
import manufacturingIndustry from "../../assets/images/industries/download (3).jpeg";
import educationIndustry from "../../assets/images/industries/download (4).jpeg";
import backgroundImage1 from "../../assets/images/slider-main/data-center-1234.jpeg";
import backgroundImage2 from "../../assets/images/slider-main/Data-center-planing.jpeg";
import backgroundImage3 from "../../assets/images/slider-main/E-N-S.jpeg";
import ens from "../../assets/images/icon-image/Enterpruner.jpg";
import consult from "../../assets/images/icon-image/consultancy.webp";

import manage from "../../assets/images/icon-image/managment.webp";

import datacenter from "../../assets/images/icon-image/Datacenter.png";

import training from "../../assets/images/icon-image/service-icon5.webp";
import ENS from "../../assets/images/services/enterprise-network-bg.jpg";
import CONSULT from "../../assets/images/services/consultancy2.jpg";

import MANAGE from "../../assets/images/services/manage2.jpg";

import DATACENTER from "../../assets/images/services/data-center-567.jpeg";

import TRAINING from "../../assets/images/services/Training.jpg";

function Home() {
  return (
    <>
      <div
        className="banner-carousel banner-carousel-1 mb-0"
        data-aos="fade-up"
      >
        <div
          className="banner-carousel-item"
          style={{
            backgroundImage: `url(${backgroundImage2})`,
          }}
        >
          <div className="slider-content">
            <div className="container h-100">
              <div className="row align-items-center h-100">
                <div className="col-md-12 text-center">
                  <h2 className="slide-title" data-animation-in="slideInLeft">
                    Your trusted partner in
                  </h2>
                  <h3
                    className="slide-sub-title"
                    data-animation-in="slideInRight"
                  >
                    ICT Solution
                  </h3>
                  <p data-animation-in="slideInLeft" data-duration-in="1.2">
                    <a
                      style={{ borderRadius: "10px" }}
                      href="service-one.html"
                      className="slider btn btn-primary zoom"
                    >
                      Our Services
                    </a>
                    <a
                      style={{ borderRadius: "10px" }}
                      href="contact.html"
                      className="slider btn btn-primary border zoom"
                    >
                      Contact Now
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="banner-carousel-item"
          style={{
            backgroundImage: `url(${backgroundImage3})`,
          }}
        >
          <div className="slider-content text-left">
            <div className="container h-100">
              <div className="row align-items-center h-100">
                <div className="col-md-12">
                  <h2
                    style={{ borderRadius: "10px" }}
                    className="slide-title-box"
                    data-animation-in="slideInDown"
                  >
                    World Class Service
                  </h2>
                  <h3 className="slide-title" data-animation-in="fadeIn">
                    When Service Matters
                  </h3>
                  <h3
                    className="slide-sub-title"
                    data-animation-in="slideInLeft"
                  >
                    Your Choice is Simple
                  </h3>
                  <p data-animation-in="slideInRight">
                    <a
                      style={{ borderRadius: "10px" }}
                      href="service-one.html"
                      className="slider btn btn-primary border zoom"
                    >
                      Our Services
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="banner-carousel-item"
          style={{
            backgroundImage: `url(${backgroundImage1})`,
          }}
        >
          <div className="slider-content text-right">
            <div className="container h-100">
              <div className="row align-items-center h-100">
                <div className="col-md-12">
                  <h3 className="slide-sub-title" data-animation-in="fadeIn">
                    We believe sustainability
                  </h3>
                  <p
                    className="slider-description lead fw-bold"
                    data-animation-in="slideInRight"
                  >
                    Empowering businesses through innovative ICT solutions
                  </p>
                  <div data-animation-in="slideInLeft">
                    <a
                      style={{ borderRadius: "10px" }}
                      href="service-one.html"
                      className="slider btn btn-primary zoom"
                      aria-label="contact-with-us"
                    >
                      Check Our Service
                    </a>
                    <a
                      style={{ borderRadius: "10px" }}
                      href="contact.html"
                      className="slider btn btn-primary border zoom"
                      aria-label="learn-more-about-us"
                    >
                      Contact Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="call-to-action-box no-padding">
        <div className="container">
          <div className="action-style-box">
            <div className="row align-items-center">
              <div className="col-md-10 text-center text-md-left">
                <div className="call-to-action-text">
                  <h3 className="action-title text-center zoom">
                    "Transforming the digital landscape with cutting-edge
                    technology"
                  </h3>
                </div>
              </div>
              {/* col end */}
            </div>
            {/* row end */}
          </div>
          {/* Action style box */}
        </div>
        {/* Container end */}
      </section>
      {/* Action end */}
      <section id="company-overview" className="py-5" data-aos="fade-up">
        <div className="container">
          {/* Company Overview Section */}
          <div className="ts-intro mb-5">
            <h3 className="into-sub-title text-center zoom">
              Company Overview
            </h3>
            <p>
              Founded by <strong>Mr. Eyuel Tirsite</strong> with the mission to
              transform the ICT landscape in Ethiopia,{" "}
              <strong>E S T ICT SOLUTION PLC</strong> is a trusted partner for
              businesses seeking high-performance and scalable network
              solutions. We specialize in enterprise-level networking, data
              center infrastructure, and managed ICT services. Our goal is to
              deliver customized solutions that improve operational efficiency,
              reduce downtime, and enhance security. With a dedicated team of
              certified professionals and strategic partnerships with global
              technology leaders, we consistently deliver state-of-the-the-art
              services to meet the growing demands of today's digital world.
              <br />
              <br />
              Our expertise extends from small and medium enterprises to
              large-scale corporate environments, ensuring that our clients have
              reliable and cutting-edge infrastructure to support their business
              operations. At <strong>E S T ICT SOLUTION PLC</strong>, we blend
              innovation with practical technology solutions to help businesses
              stay ahead of the competition.
            </p>
          </div>

          {/* Features Section */}
          <div className="row text-center " data-aos="fade-up">
            <div className="col-md-6 mb-4">
              <div className="ts-service-box p-4 zoom">
                <span className="ts-service-icon">
                  <i className="fas fa-trophy"></i>
                </span>
                <h3 className="service-box-title mt-3">
                  We've Reputation for Excellence
                </h3>
              </div>
            </div>
            <div className="col-md-6 mb-4 zoom">
              <div className="ts-service-box p-4">
                <span className="ts-service-icon">
                  <i className="fas fa-sliders-h"></i>
                </span>
                <h3 className="service-box-title mt-3">
                  We Build Partnerships
                </h3>
              </div>
            </div>
            <div className="col-md-6 mb-4 zoom">
              <div className="ts-service-box p-4">
                <span className="ts-service-icon">
                  <i className="fas fa-thumbs-up"></i>
                </span>
                <h3 className="service-box-title mt-3">Guided by Commitment</h3>
              </div>
            </div>
            <div className="col-md-6 mb-4 zoom">
              <div className="ts-service-box p-4">
                <span className="ts-service-icon">
                  <i className="fas fa-users"></i>
                </span>
                <h3 className="service-box-title mt-3">
                  A Team of Professionals
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        data-aos="fade-up"
        id="ts-service-area"
        className="ts-service-area pb-0 align-items-center"
      >
        <div className="container">
          <div className="row text-center">
            <div className="col-12">
              <h2 className="section-title zoom">We Are Specialists In</h2>
              <h3 className="section-sub-title zoom">What We Do</h3>
            </div>
          </div>
          {/*/ Title row end */}

          {/* Service 1 */}
          <div className="row" data-aos="fade-up">
            <div className="col-lg-6 col-sm-12" data-aos="fade-right">
              <div className="ts-service-box d-flex">
                <div className="ts-service-box-img zoom">
                  <img loading="lazy" src={ens} alt="service-icon" />
                </div>
                <div className="ts-service-box-info">
                  <h3 className="service-box-title">
                    <a href="service-one.html" className="btn btn-primary zoom">
                      Enterprise Network Solutions
                    </a>
                  </h3>
                  <p>
                    We design, implement, and manage reliable and secure network
                    infrastructures tailored to your business needs. Our
                    solutions ensure robust connectivity and performance,
                    minimizing downtime and optimizing productivity.
                  </p>
                  <ul className="custom-bullets zoom">
                    <li>
                      <strong>Network Design & Architecture</strong>
                    </li>
                    <li>
                      <strong>LAN/WAN Solutions</strong>
                    </li>
                    <li>
                      <strong>Wireless Networking</strong>
                    </li>
                    <li>
                      <strong>Data Center Networking</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-lg-6" data-aos="fade-left">
              <img
                className="custom-rounded"
                src={ENS}
                height="320px "
                width="550px"
                alt="Enterprise Network Solutions"
              />
            </div>
          </div>
          {/* Service 1 end */}

          <br />
          <br />

          {/* Service 2 */}
          <div className="row" data-aos="fade-up">
            <div className="col-lg-6 col-sm-12" data-aos="fade-right">
              <div className="ts-service-box d-flex">
                <div className="ts-service-box-img zoom">
                  <img loading="lazy" src={consult} alt="service-icon" />
                </div>
                <div className="ts-service-box-info">
                  <h3 className="service-box-title">
                    <a href="service-two.html" className="btn btn-primary zoom">
                      ICT Consultancy Services
                    </a>
                  </h3>
                  <p>
                    Our consultancy team brings years of experience in the ICT
                    field to help organizations plan and execute their
                    technology roadmaps. We provide strategic advice and
                    technical expertise to ensure that your ICT investments
                    align with your business goals.
                  </p>
                  <ul className="custom-bullets zoom">
                    <li>
                      <strong>Infrastructure Audits & Assessments</strong>
                    </li>
                    <li>
                      <strong>Technology Roadmaps</strong>
                    </li>
                    <li>
                      <strong>Cloud Migration</strong>
                    </li>
                    <li>
                      <strong>IT Service Management (ITSM)</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-sm-12" data-aos="fade-left">
              <img
                className="custom-rounded"
                src={CONSULT}
                height="320px "
                width="550px"
                alt="ICT Consultancy Services"
              />
            </div>
          </div>
          {/* Service 2 end */}

          <br />
          <br />

          {/* Service 3 */}
          <div className="row" data-aos="fade-up">
            <div className="col-lg-6 col-sm-12" data-aos="fade-right">
              <div className="ts-service-box d-flex">
                <div className="ts-service-box-img zoom">
                  <img loading="lazy" src={manage} alt="service-icon" />
                </div>
                <div className="ts-service-box-info">
                  <h3 className="service-box-title">
                    <a
                      href="service-three.html"
                      className="btn btn-primary zoom"
                    >
                      Managed ICT Services
                    </a>
                  </h3>
                  <p>
                    Our managed services model ensures that your business can
                    focus on core activities while we handle the complexity of
                    managing and optimizing your IT systems. We provide 24/7
                    support and proactive monitoring to keep your operations
                    running smoothly.
                  </p>
                  <ul className="custom-bullets zoom">
                    <li>
                      <strong>Proactive Network Monitoring</strong>
                    </li>
                    <li>
                      <strong>Cybersecurity Solutions</strong>
                    </li>
                    <li>
                      <strong>Disaster Recovery & Business Continuity</strong>
                    </li>
                    <li>
                      <strong>Help Desk & Support</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-sm-12" data-aos="fade-left">
              <img
                className="custom-rounded"
                src={MANAGE}
                height="345px "
                width="550px"
                alt="Managed ICT Services"
              />
            </div>
          </div>
          {/* Service 3 end */}

          <br />
          <br />

          {/* Service 4 */}
          <div className="row" data-aos="fade-up">
            <div className="col-lg-6 col-sm-12" data-aos="fade-right">
              <div className="ts-service-box d-flex">
                <div className="ts-service-box-img zoom">
                  <img loading="lazy" src={datacenter} alt="service-icon" />
                </div>
                <div className="ts-service-box-info">
                  <h3 className="service-box-title">
                    <a
                      href="service-four.html"
                      className="btn btn-primary zoom"
                    >
                      Data Center Facility Solutions
                    </a>
                  </h3>
                  <p>
                    Our expertise in data center infrastructure ensures that
                    your business-critical applications and data are housed in
                    secure, reliable, and highly available environments.
                  </p>
                  <ul className="custom-bullets zoom">
                    <li>
                      <strong>Planning & Optimization</strong>
                    </li>
                    <li>
                      <strong>Server & Storage Solutions</strong>
                    </li>
                    <li>
                      <strong>Virtualization</strong>
                    </li>
                    <li>
                      <strong>Cooling & Power Solutions</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-sm-12" data-aos="fade-left">
              <img
                className="custom-rounded"
                src={DATACENTER}
                height="300px "
                width="550px"
                alt="Data Center Facility Solutions"
              />
            </div>
          </div>
          {/* Service 4 end */}

          <br />
          <br />

          {/* Service 5 */}
          <div className="row" data-aos="fade-up">
            <div className="col-lg-6 col-sm-12" data-aos="fade-right">
              <div className="ts-service-box d-flex">
                <div className="ts-service-box-img zoom">
                  <img loading="lazy" src={training} alt="service-icon" />
                </div>
                <div className="ts-service-box-info">
                  <h3 className="service-box-title">
                    <a
                      href="service-five.html"
                      className="btn btn-primary zoom"
                    >
                      Training and Capacity Building
                    </a>
                  </h3>
                  <p>
                    We offer a wide range of professional training programs to
                    empower your IT staff with the skills and knowledge they
                    need to manage and optimize ICT infrastructure. Our training
                    sessions are led by certified experts with real-world
                    experience.
                  </p>
                  <ul className="custom-bullets zoom">
                    <li>
                      <strong>Certified Training Programs</strong>
                    </li>
                    <li>
                      <strong>Custom Training</strong>
                    </li>
                    <li>
                      <strong>Data Center Training</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-sm-12" data-aos="fade-left">
              <img
                className="custom-rounded"
                src={TRAINING}
                height="300px "
                width="550px"
                alt="Training and Capacity Building"
              />
            </div>
          </div>
          {/* Service 5 end */}
        </div>
        {/*/ Container end */}
      </section>
      {/* Service end */}
      <section className="content" id="partner" data-aos="fade-up">
        <div className="container">
          <div className="mt-5 mt-lg-0">
            <h3 className="column-title text-center zoom">
              Technology Partnerships
            </h3>

            <div className="row all-clients slider">
              <div className="col-sm-4 col-lg-2">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={ciscoLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 1 end */}

              <div className="col-sm-4 col-lg-2">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={huaweiLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 2 end */}

              <div className="col-sm-4 col-lg-2">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={microsoftLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 3 end */}

              <div className="col-sm-4 col-lg-2">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={vmwarLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 4 end */}

              <div className="col-sm-4 col-lg-2">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={fortinetLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 5 end */}

              <div className="col-sm-4 col-lg-2">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={dellEmcLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 6 end */}
              <div className="col-sm-4 col-lg">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={hpeLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 6 end */}
              <div className="col-sm-4 col-lg">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={juniperLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 6 end */}
              <div className="col-sm-4 col-lg">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={apcLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 6 end */}
              <div className="col-sm-4 col-lg">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={hikvisionLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 6 end */}
              <div className="col-sm-4 col-lg">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={dahuaLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 6 end */}
            </div>
            {/* Clients row end */}
          </div>
          {/* Col end */}

          {/*/ Content row end */}
        </div>
        {/*/ Container end */}
      </section>
      <section id="Industries" className="news" data-aos="fade-up">
        <div className="container">
          <div className="row text-center">
            <div className="col-12">
              <h3 className="section-sub-title text-center zoom">
                Industries We Serve
              </h3>
            </div>
          </div>
          {/*/ Title row end */}

          <div className="row" data-aos="fade-up">
            <div className="col-lg-4 col-md-4 mb-4">
              <div className="latest-post">
                <div className="latest-post-media">
                  <a href="#!" className="latest-post-img">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={telecomIndustry}
                      alt="img"
                    />
                  </a>
                </div>
                <div className="post-body">
                  <h4 className="post-title">
                    <a href="#!" className="d-inline-block">
                      Telecom
                    </a>
                  </h4>
                  <div className="latest-post-meta">
                    <span className="post-item-date">
                      <i className="fa fa-clock-o"></i>End-to-end networking
                      solutions for seamless communication.
                    </span>
                  </div>
                </div>
              </div>
              {/* Latest post end */}
            </div>
            {/* 1st post col end */}

            <div className="col-lg-4 col-md-4 mb-4" data-aos="fade-up">
              <div className="latest-post">
                <div className="latest-post-media">
                  <a href="#!" className="latest-post-img">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={bankingIndustry}
                      alt="img"
                    />
                  </a>
                </div>
                <div className="post-body">
                  <h4 className="post-title">
                    <a href="#!" className="d-inline-block">
                      Banking and Financial Services
                    </a>
                  </h4>
                  <div className="latest-post-meta">
                    <span className="post-item-date">
                      <i className="fa fa-clock-o"></i>High-security
                      infrastructure crucially serves to protect sensitive data.
                    </span>
                  </div>
                </div>
              </div>
              {/* Latest post end */}
            </div>
            <div className="col-lg-4 col-md-4 mb-4" data-aos="fade-up">
              <div className="latest-post">
                <div className="latest-post-media">
                  <a href="#!" className="latest-post-img">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={healthcareIndustry}
                      alt="img"
                    />
                  </a>
                </div>
                <div className="post-body">
                  <h4 className="post-title">
                    <a href="#!" className="d-inline-block">
                      Healthcare
                    </a>
                  </h4>
                  <div className="latest-post-meta">
                    <span className="post-item-date">
                      <i className="fa fa-clock-o"></i>Robust systems that
                      ensure data privacy and uptime in critical environments.
                    </span>
                  </div>
                </div>
              </div>
              {/* Latest post end */}
            </div>
            <div className="col-lg-4 col-md-4 mb-4" data-aos="fade-up">
              <div className="latest-post">
                <div className="latest-post-media">
                  <a href="#!" className="latest-post-img">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={governmentIndustry}
                      alt="img"
                    />
                  </a>
                </div>
                <div className="post-body">
                  <h4 className="post-title">
                    <a href="#!" className="d-inline-block">
                      Government & Public Sector
                    </a>
                  </h4>
                  <div className="latest-post-meta">
                    <span className="post-item-date">
                      <i className="fa fa-clock-o"></i>Scalable and secure IT
                      solutions for government entities.
                    </span>
                  </div>
                </div>
              </div>
              {/* Latest post end */}
            </div>
            <div className="col-lg-4 col-md-4 mb-4" data-aos="fade-up">
              <div className="latest-post">
                <div className="latest-post-media">
                  <a href="#!" className="latest-post-img">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={manufacturingIndustry}
                      alt="img"
                    />
                  </a>
                </div>
                <div className="post-body">
                  <h4 className="post-title">
                    <a href="#!" className="d-inline-block">
                      Manufacturing
                    </a>
                  </h4>
                  <div className="latest-post-meta">
                    <span className="post-item-date">
                      <i className="fa fa-clock-o"></i>Smart networks enabling
                      automated data interchange throughout production.
                    </span>
                  </div>
                </div>
              </div>
              {/* Latest post end */}
            </div>
            <div className="col-lg-4 col-md-4 mb-4" data-aos="fade-up">
              <div className="latest-post">
                <div className="latest-post-media">
                  <a href="#!" className="latest-post-img">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={educationIndustry}
                      alt="img"
                    />
                  </a>
                </div>
                <div className="post-body">
                  <h4 className="post-title">
                    <a href="#!" className="d-inline-block">
                      Education
                    </a>
                  </h4>
                  <div className="latest-post-meta">
                    <span className="post-item-date">
                      <i className="fa fa-clock-o"></i>Reliable infrastructure
                      for modern e-learning solutions and digital education.
                    </span>
                  </div>
                </div>
              </div>
              {/* Latest post end */}
            </div>
          </div>
        </div>
        {/*/ Container end */}
      </section>
      {/*/ News end */}
      <div
        data-aos="fade-up"
        className="container-fluid py-5"
        data-aos-delay="100" // Example delay in milliseconds
      >
        <div className="container py-5">
          <div
            className="section-title text-center position-relative pb-3 mb-5 mx-auto"
            style={{ maxWidth: "600px" }}
          >
            <h1 className="mb-0 zoom">Why Choose Us</h1>
            <p>We Are Here to Grow Your Business Exponentially</p>
          </div>
          <div className="row g-5">
            <div className="col-lg-6">
              <div className="row g-5">
                <div
                  className="col-12 row"
                  data-wow-delay="0.2s"
                  data-aos="fade-right"
                >
                  <div
                    className="col-2 bg-warning rounded d-flex align-items-center justify-content-center mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i
                      className="fa fa-users text-white"
                      aria-hidden="true"
                    ></i>
                  </div>
                  <div className="col-10">
                    <h4 className="">Experienced Team</h4>
                    <p className="mb-0">
                      Our team of certified professionals brings years of
                      hands-on experience in network design, implementation, and
                      management.
                    </p>
                    <br />
                    <br />
                  </div>
                </div>

                <div
                  className="col-12 row wow zoomIn"
                  data-wow-delay="0.6s"
                  data-aos="fade-right"
                >
                  <div
                    className="col-2 bg-warning rounded d-flex align-items-center justify-content-center mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i
                      className="fa fa-lightbulb text-white"
                      aria-hidden="true"
                    ></i>
                  </div>
                  <div className="col-10">
                    <h4>Proven Solutions</h4>
                    <p className="mb-0">
                      We deliver solutions that have been tested and proven in
                      the most demanding environments.
                    </p>
                    <br />
                    <br />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div
                className="row g-5"
                data-wow-delay="0.4s"
                data-aos="fade-left"
              >
                <div className="col-12 row wow zoomIn">
                  <div
                    className="col-2 bg-warning rounded d-flex align-items-center justify-content-center mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i
                      className="fa fa-globe text-white"
                      aria-hidden="true"
                    ></i>
                  </div>
                  <div className="col-10">
                    <h4>Global Partnerships</h4>
                    <p className="mb-0">
                      Our strategic alliances with leading ICT vendors enable us
                      to offer the latest in technology at competitive prices.
                    </p>
                    <br />
                    <br />
                    <br />
                  </div>
                </div>

                <div
                  className="col-12 row wow zoomIn"
                  data-wow-delay="0.8s"
                  data-aos="fade-left"
                >
                  <div
                    className="col-2 bg-warning rounded d-flex align-items-center justify-content-center mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i className="fa fa-user text-white" aria-hidden="true"></i>
                  </div>
                  <div className="col-10">
                    <h4>Customer-Centric Approach</h4>
                    <p className="mb-0">
                      We take the time to understand your business needs and
                      deliver solutions that are customized to your specific
                      challenges.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
