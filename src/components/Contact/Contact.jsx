import React from "react";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import {
//   faMapMarkerAlt,
//   faEnvelope,
//   faPhoneSquare,
// } from "@fortawesome/free-solid-svg-icons";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import { useEffect } from "react";
import contact from "../../assets/Images/banner/contact12345.jpeg";
function Contact() {
  return (
    <>
      <div
        data-aos="fade-up"
        className="banner-area"
        style={{
          backgroundImage: `url(${contact})`,
        }}
      >
        <div className="banner-text">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="banner-heading" data-aos="fade-up">
                  <h1 className="banner-title">Contact Us</h1>
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb justify-content-center">
                      <li className="breadcrumb-item">
                        <a href="/index.html">Home</a>
                      </li>
                      <li
                        className="breadcrumb-item active"
                        aria-current="page"
                      >
                        <a href="./contact.html">Contact Us</a>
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
        <div className="container">
          <div className="row text-center">
            <div className="col-12">
              <h2 className="section-title">Reaching our Office</h2>
              <h3 className="section-sub-title">Find Our Location</h3>
            </div>
          </div>
          {/*/ Title row end */}

          <div className="row" data-aos="fade-up">
            <div className="col-md-4">
              <div className="ts-service-box-bg text-center h-100">
                <span className="ts-service-icon icon-round">
                  <i className="fas fa-map-marker-alt mr-0"></i>
                </span>
                <div className="ts-service-box-content">
                  <h4>Visit Our Office</h4>
                  <p>
                    <a
                      href="https://www.google.com/maps/@8.9898751,38.7945503,125m/data=!3m1!1e3?entry=ttu&g_ep=EgoyMDI1MDQyMC4wIKXMDSoJLDEwMjExNDU1SAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <strong>ADDIS ABABA, ETHIOPIA</strong>
                    </a>
                  </p>
                </div>
              </div>
            </div>
            {/* Col 1 end */}

            <div className="col-md-4" data-aos="fade-up">
              <div className="ts-service-box-bg text-center h-100">
                <span className="ts-service-icon icon-round">
                  <i className="fa fa-envelope mr-0"></i>
                </span>
                <div className="ts-service-box-content">
                  <h4>Email Us</h4>
                  <p>
                    <a href="mailto:info@estictsolution.et">
                      <strong>info@estictsolution.et</strong>
                    </a>
                  </p>
                </div>
              </div>
            </div>
            {/* Col 2 end */}

            <div className="col-md-4" data-aos="fade-up">
              <div className="ts-service-box-bg text-center h-100">
                <span className="ts-service-icon icon-round">
                  <i className="fa fa-phone-square mr-0"></i>
                </span>
                <div className="ts-service-box-content">
                  <h4>Call Us</h4>
                  <p>
                    <a href="tel:+251-913820682">
                      <strong>+251-913820682</strong>
                    </a>
                  </p>
                </div>
              </div>
            </div>
            {/* Col 3 end */}
          </div>
          {/* 1st row end */}

          <div className="gap-60"></div>

          <iframe
            data-aos="fade-up"
            id="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d187.61162892468795!2d38.794198549366214!3d8.989962468671338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cd5b2c196d%3A0x489d0aab80bee0e0!2sGorilla%20Media!5e1!3m2!1sen!2set!4v1730188726958!5m2!1sen!2set"
            width="1200"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>

          <div className="gap-40"></div>

          <div className="row text-center" data-aos="fade-up">
            <div className="col-md-12">
              <h3 className="column-title">We'd Love to Hear From You</h3>
              <form
                id="contact-form"
                action="http://localhost:3000/send-email"
                method="POST"
                role="form"
                className="styled-contact-form"
              >
                <div className="error-container"></div>
                <div className="row">
                  {/* Name Field */}
                  <div className="col-md-4" data-aos="fade-up">
                    <div className="form-group">
                      <label htmlFor="name">Your Name</label>
                      <input
                        className="form-control form-control-name"
                        name="name"
                        id="name"
                        placeholder="Enter your full name"
                        type="text"
                        required
                        aria-required="true"
                      />
                    </div>
                  </div>
                  {/* Email Field */}
                  <div className="col-md-4" data-aos="fade-up">
                    <div className="form-group">
                      <label htmlFor="email">Your Email</label>
                      <input
                        className="form-control form-control-email"
                        name="email"
                        id="email"
                        placeholder="Enter your email address"
                        type="email"
                        required
                        aria-required="true"
                      />
                    </div>
                  </div>
                  {/* Subject Field */}
                  <div className="col-md-4" data-aos="fade-up">
                    <div className="form-group">
                      <label htmlFor="subject">Subject</label>
                      <input
                        className="form-control form-control-subject"
                        name="subject"
                        id="subject"
                        placeholder="Enter the subject"
                        type="text"
                        required
                        aria-required="true"
                      />
                    </div>
                  </div>
                </div>
                {/* Message Field */}
                <div className="form-group" data-aos="fade-up">
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    className="form-control form-control-message"
                    name="message"
                    id="message"
                    placeholder="Write your message here..."
                    rows="8"
                    required
                    aria-required="true"
                  ></textarea>
                </div>
                {/* Submit Button */}
                <div className="text-right">
                  <button className="btn btn-primary solid blank" type="submit">
                    Send Message
                  </button>
                </div>
              </form>
              {/* Placeholder for success/error message */}
              <div id="form-message" className="mt-3"></div>
            </div>
          </div>
        </div>
        {/* Conatiner end */}
      </section>
      {/* Main container end */}
    </>
  );
}

export default Contact;
