import Link from "next/link"
import React, { useState } from 'react';
import ModalVideo from 'react-modal-video';

const About = () => {
  const [isOpen, setOpen] = useState(false)
  return (
    <>

    <section className="about_section section_space_lg">
      <div className="container">
        <div className="row align-items-center justify-content-lg-between">
          <div className="col-lg-6 order-lg-last">
            <div className="image_widget">
              <img src="/images/about/about_image_1-min.jpg" alt="About Image - Talking Minds – Psychotherapist React NextJs Template" />
              <div className="image_shape bg_primary_light"></div>
              <div className="about_video_icon">
                <a onClick={() => setOpen(true)} className="video_play_btn popup_video"><i className="fa-duotone fa-play" /></a>                 
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about_content">
              <div className="section_heading mb-4">
                <h2 className="section_heading_text">
                  <mark>Dr. Merry Stone</mark> — Licensed Mental Health Counselor, Psychotherapist  
                </h2>
                <p className="section_heading_description mb-0 ">It is a long established fact that a reader will be distracted by the readable content of a page. Sed ut perspiciatis unde omnis iste natus error.</p>
              </div>
              <div className="row">
                <div className="col-md-5 col-sm-6">
                  <ul className="info_list unordered_list_block">
                    <li>
                      <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                      <span className="info_text">Personal Consultations</span>
                    </li>
                    <li>
                      <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                      <span className="info_text">Group Therapy</span>
                    </li>
                    <li>
                      <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                      <span className="info_text">Online Therapy</span>
                    </li>
                  </ul>
                </div>
                <div className="col-md-5 col-sm-6">
                  <ul className="info_list unordered_list_block">
                    <li>
                      <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                      <span className="info_text">Unique technique</span>
                    </li>
                    <li>
                      <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                      <span className="info_text">Couple Problem</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="btn_wrap pb-0">
                <Link className="btn btn-primary" href="page-about">
                  <span className="btn_text" data-text="Learn More">Learn More</span>
                  <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <ModalVideo channel='youtube' autoplay isOpen={isOpen} videoId="tFC3jE34ilc" onClose={() => setOpen(false)} />

    </>
  );
};
export default About
