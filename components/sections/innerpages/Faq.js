import Link from "next/link";
import React, { useState } from 'react';
import ModalVideo from 'react-modal-video';

const Faq = () => {
  const [isOpen, setOpen] = useState(false)

  const [isActive, setIsActive] = useState({
      status: false,
      key: 1,
  })

  const handleClick = (key) => {
      if (isActive.key === key) {
          setIsActive({
              status: false,
          })
      } else {
          setIsActive({
              status: true,
              key,
          })
      }
  }
  return (
    <>
  <section className="faq_section section_space_lg pb-0">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <div className="pe-lg-5">
            <div className="section_heading mb-4">
              <h2 className="section_heading_text mb-0">The most popular questions to discuss mental health</h2>
            </div>
            <div className="accordion faq-box-style1" id="faq_accordion">
              <ul className="accordion-box">
                {/* Block */}
                <li className="accordion block">
                  <div className={isActive.key == 1 ? "acc-btn active" : "acc-btn"} onClick={() => handleClick(1)}>
                    What is mental health?
                    <div className="icon fas fa-plus"></div>
                  </div>
                  <div className={isActive.key == 1 ? "acc-content current" : "acc-content"}>
                    <div className="content">
                      <div className="text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</div>
                    </div>
                  </div>
                </li>
                {/* Block */}
                <li className="accordion block">
                  <div className={isActive.key == 2 ? "acc-btn active" : "acc-btn"} onClick={() => handleClick(2)}>
                    What do I do if the support doesn't help?
                    <div className="icon fas fa-plus"></div>
                  </div>
                  <div className={isActive.key == 2 ? "acc-content current" : "acc-content"}>
                    <div className="content">
                      <div className="text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</div>
                    </div>
                  </div>
                </li>
                {/* Block */}
                <li className="accordion block">
                  <div className={isActive.key == 3 ? "acc-btn active" : "acc-btn"} onClick={() => handleClick(3)}>
                    Can you prevent mental health problems?
                    <div className="icon fas fa-plus"></div>
                  </div>
                  <div className={isActive.key == 3 ? "acc-content current" : "acc-content"}>
                    <div className="content">
                      <div className="text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</div>
                    </div>
                  </div>
                </li>
                {/* Block */}
                <li className="accordion block mb-0">
                  <div className={isActive.key == 4 ? "acc-btn active" : "acc-btn"} onClick={() => handleClick(4)}>
                    What are the 7 components of mental health?
                    <div className="icon fas fa-plus"></div>
                  </div>
                  <div className={isActive.key == 4 ? "acc-content current" : "acc-content"}>
                    <div className="content">
                      <div className="text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</div>
                    </div>
                  </div>
                </li>
                {/* Block */}
                <li className="accordion block mb-0">
                  <div className={isActive.key == 5 ? "acc-btn active" : "acc-btn"} onClick={() => handleClick(5)}>
                    Are there cures for mental health problems?
                    <div className="icon fas fa-plus"></div>
                  </div>
                  <div className={isActive.key == 5 ? "acc-content current" : "acc-content"}>
                    <div className="content">
                      <div className="text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</div>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="image_widget text-center">
            <img src="/images/about/about_image_16-min.jpg" alt="About Image - Talking Minds – Psychotherapist React NextJs Template" />
            <div className="image_shape bg_primary_light"></div>
            <div className="about_video_icon">
              <a onClick={() => setOpen(true)} className="video_play_btn popup_video"><i className="fa-duotone fa-play" /></a>     
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section className="contact_section section_space_lg">
    <div className="container">
      <div className="section_heading text-center">
        <h2 className="section_heading_text">Contact Info</h2>
        <p className="section_heading_description mb-0 ">If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything </p>
      </div>
      <div className="contact_infobox_wrapper row justify-content-center">
        <div className="col-lg-3 col-md-6 col-sm-6">
          <div className="contact_info_box">
            <div className="item_icon"><i className="fa-solid fa-phone"></i></div>
            <div className="item_contact">
              <h3 className="item_title">Phone</h3>
              <ul className="info_list unordered_list_block">
                <li><span className="info_text">+880-1680-6361-89</span></li>
                <li><span className="info_text">+1-234-56-78-123</span></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-6 col-sm-6">
          <div className="contact_info_box">
            <div className="item_icon"><i className="fa-solid fa-envelope"></i></div>
            <div className="item_contact">
              <h3 className="item_title">Email</h3>
              <ul className="info_list unordered_list_block">
                <li><span className="info_text">info@talkingminds.com</span></li>
                <li><span className="info_text">contact@talkingminds.com</span></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-6 col-sm-6">
          <div className="contact_info_box">
            <div className="item_icon"><i className="fa-solid fa-location-dot"></i></div>
            <div className="item_contact">
              <h3 className="item_title">Address</h3>
              <ul className="info_list unordered_list_block">
                <li><span className="info_text">49, Caradon Hill, </span></li>
                <li><span className="info_text">ULBSTER</span></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-6 col-sm-6">
          <div className="contact_info_box">
            <div className="item_icon"><i className="fa-solid fa-clock"></i></div>
            <div className="item_contact">
              <h3 className="item_title">Working Hours</h3>
              <ul className="info_list unordered_list_block">
                <li><span className="info_text">Mon to Fri 8 am - 6 pm</span></li>
                <li><span className="info_text">Sat to Sun 9 am - 2 pm</span></li>
              </ul>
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
export default Faq
