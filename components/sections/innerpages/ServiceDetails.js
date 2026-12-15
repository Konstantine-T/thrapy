import Link from "next/link";
import React, { useState } from 'react';
import ModalVideo from 'react-modal-video';

const ServiceDetails = () => {
  const [isOpen, setOpen] = useState(false)
  return (
    <>

  <section className="service_details_section section_space_lg">
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="details_content">
            <h2 className="details_item_title">A program that will help you if…</h2>
            <p>Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing.</p>
          </div>
        </div>
      </div>

      <div className="video_wrapper text-center" style={{ backgroundImage: 'url(/images/video/video_poster_image_1-min.jpg)' }}>
        <a onClick={() => setOpen(true)} className="video_play_btn popup_video"><i className="fa-duotone fa-play" /></a> 
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="details_content">
            <p> Ontrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.</p>
          </div>
        </div>
      </div>

      <div className="row mb-5">
        <div className="col-lg-6">
          <div className="service_author">
            <h3 className="details_info_title">About the author of the service</h3>
            <div className="d-md-flex">
              <div className="author_image">
                <img src="/images/meta/author_image_3-min.png" alt="Talking Minds - Psychotherapist React NextJs Template" />
              </div>
              <div className="author_content">
                <h4 className="author_name">Dr. Merry Rose</h4>
                <span className="author_designation">Practicing psychologist, Psy. D</span>
                <p>Phasellus viverra nulla ut metus varius laoreet. Quisque Nullam quis ante. Etiam sit amet orci eget eros  tincidunt. </p>
                <Link className="btn-link" href="#!">
                  <span className="btn_text">More Info</span>
                  <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="service_cost_info">
            <h3 className="details_info_title">Appointment for a consultation</h3>
            <div className="item_price">
              <span className="price_value">50$</span>
              <sub>/ Session price</sub>
            </div>
            <p>Phasellus viverra nulla ut metus varius laoreet. Quisque Nullam quis ante. Etiam sit amet orci eget eros   tincidunt. Etiam sit amet orci eget eros  tincidunt. </p>
            <Link className="btn-link" href="#!">
              <span className="btn_text">Buy Now</span>
              <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
            </Link>
          </div>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="details_content mb-5">
            <h3 className="details_info_title">How a therapy can solve your problem?</h3>
            <p className="mb-4">The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested.  Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation.</p>
            <ul className="info_list unordered_list_block mb-4">
              <li>
                <span className="info_icon">
                  <i className="fa-light fa-circle-check"></i>
                </span>
                <span className="info_text">Making effective decisions</span>
              </li>
              <li>
                <span className="info_icon">
                  <i className="fa-light fa-circle-check"></i>
                </span>
                <span className="info_text">Generating creative means of dealing with problems</span>
              </li>
              <li>
                <span className="info_icon">
                  <i className="fa-light fa-circle-check"></i>
                </span>
                <span className="info_text">Accurately identifying barriers to reaching one’s goals</span>
              </li>
            </ul>
            <p className="mb-0">Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation.</p>
          </div>

          <div className="prev_next_post_nav">
            <Link href="#!">
              <span className="item_icon"><i className="fa-regular fa-angle-left"></i></span>
              <span className="item_content">
                <b>Previous</b>
                <strong>Relationships</strong>
              </span>
            </Link>
            <Link href="#!">
              <span className="item_icon"><i className="fa-regular fa-angle-right"></i></span>
              <span className="item_content">
                <b>Next</b>
                <strong>Couples Counseling</strong>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section className="service_section section_space_lg bg_primary_light">
    <div className="container">
      <div className="section_heading text-center">
        <h2 className="section_heading_text">Other Services</h2>
        <p className="section_heading_description mb-0 ">Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="service_item">
            <div className="item_icon">
              <img src="/images/icons/icon_brain.svg" alt="Brain Icon - Talking Minds – Psychotherapist React NextJs Template"/>
            </div>
            <div className="item_contact">
              <h3 className="item_title">Depression Therapy</h3>
              <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusant doloremqe laudantium.</p>
              <Link className="btn-link" href="page-service-details">
                <span className="btn_text">More Info</span>
                <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
              </Link>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="service_item">
            <div className="item_icon">
              <img src="/images/icons/icon_head_double.svg" alt="Head Double Icon - Talking Minds – Psychotherapist React NextJs Template"/>
            </div>
            <div className="item_contact">
              <h3 className="item_title">Couples Counseling</h3>
              <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusant doloremqe laudantium.</p>
              <Link className="btn-link" href="page-service-details">
                <span className="btn_text">More Info</span>
                <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
              </Link>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="service_item">
            <div className="item_icon">
              <img src="/images/icons/icon_head.svg" alt="Brain Icon - Talking Minds – Psychotherapist React NextJs Template"/>
            </div>
            <div className="item_contact">
              <h3 className="item_title">Relationships</h3>
              <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusant doloremqe laudantium.</p>
              <Link className="btn-link" href="page-service-details">
                <span className="btn_text">More Info</span>
                <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="btn_wrap pb-0 text-center">
        <Link className="btn btn-primary" href="page-service">
          <span className="btn_text" data-text="All Services">All Services</span>
          <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
        </Link>
      </div>
    </div>
  </section>

  <section className="work_process_section section_space_lg pb-0">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6 order-lg-last">
          <div className="images_group_widget">
            <ul className="unordered_list">
              <li>
                <img src="/images/about/about_image_12-min.png" alt="Talking Minds - Psychotherapist React NextJs Template" />
                <img src="/images/about/about_image_13-min.png" alt="Talking Minds - Psychotherapist React NextJs Template" />
              </li>
              <li>
                <img src="/images/about/about_image_14-min.png" alt="Talking Minds - Psychotherapist React NextJs Template" />
                <img src="/images/about/about_image_15-min.png" alt="Talking Minds - Psychotherapist React NextJs Template" />
              </li>
            </ul>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="section_heading">
            <h2 className="section_heading_text mb-0">
              Stages of Consultation With Patients on Mental Health
            </h2>
          </div>
          <div className="row">
            <div className="col-md-6 col-sm-6">
              <div className="work_process_item">
                <div className="serial_number">01</div>
                <h3 className="item_title">Request on the site</h3>
                <p className="mb-0">Sed ut perspiciatis unde omnis iste natus error sit voluptatem</p>
              </div>
            </div>
            <div className="col-md-6 col-sm-6">
              <div className="work_process_item">
                <div className="serial_number">02</div>
                <h3 className="item_title">Timing</h3>
                <p className="mb-0">Sed ut perspiciatis unde omnis iste natus error sit voluptatem</p>
              </div>
            </div>
            <div className="col-md-6 col-sm-6">
              <div className="work_process_item">
                <div className="serial_number">03</div>
                <h3 className="item_title">Conducting a session</h3>
                <p className="mb-0">Sed ut perspiciatis unde omnis iste natus error sit voluptatem</p>
              </div>
            </div>
            <div className="col-md-6 col-sm-6">
              <div className="work_process_item">
                <div className="serial_number">04</div>
                <h3 className="item_title">Satisfied review</h3>
                <p className="mb-0">Sed ut perspiciatis unde omnis iste natus error sit voluptatem</p>
              </div>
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
export default ServiceDetails