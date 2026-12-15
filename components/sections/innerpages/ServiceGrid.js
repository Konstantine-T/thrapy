import Link from "next/link";

const ServiceGrid = () => {
  return (
    <>

  <section className="service_section section_space_lg">
    <div className="container">
      <div className="section_heading text-center">
        <h2 className="section_heading_text">Mental Health Therapy Programs</h2>
        <p className="section_heading_description mb-0 ">Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
      </div>
      <div className="row justify-content-center">
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="service_item">
            <div className="item_icon">
              <img src="/images/icons/icon_brain.svg" alt="Brain Icon - Talking Minds – Psychotherapist React NextJs Template" />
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
              <img src="/images/icons/icon_head_double.svg" alt="Head Double Icon - Talking Minds – Psychotherapist React NextJs Template" />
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
              <img src="/images/icons/icon_head.svg" alt="Brain Icon - Talking Minds – Psychotherapist React NextJs Template" />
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
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="service_item">
            <div className="item_icon">
              <img src="/images/icons/icon_head_plus.svg" alt="Brain Icon - Talking Minds – Psychotherapist React NextJs Template" />
            </div>
            <div className="item_contact">
              <h3 className="item_title">Anxiety Disorder</h3>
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
              <img src="/images/icons/icon_head_children.svg" alt="Head Double Icon - Talking Minds – Psychotherapist React NextJs Template" />
            </div>
            <div className="item_contact">
              <h3 className="item_title">Children Therapy</h3>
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
              <img src="/images/icons/icon_brain_plus.svg" alt="Brain Icon - Talking Minds – Psychotherapist React NextJs Template" />
            </div>
            <div className="item_contact">
              <h3 className="item_title">Individual Therapy</h3>
              <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusant doloremqe laudantium.</p>
              <Link className="btn-link" href="page-service-details">
                <span className="btn_text">More Info</span>
                <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section className="about_section section_space_lg bg_primary_light">
    <div className="container">
      <div className="row align-items-center justify-content-lg-between">
        <div className="col-lg-6 order-lg-last">
          <div className="image_widget ps-lg-4">
            <img src="/images/about/about_image_10-min.jpg" alt="About Image - Talking Minds – Psychotherapist React NextJs Template" />
          </div>
        </div>
        <div className="col-lg-6">
          <div className="about_content">
            <div className="section_heading mb-lg-5">
              <h2 className="section_heading_text">Children Therapy</h2>
              <p className="section_heading_description mb-0 ">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusant doloremqe laudantium.</p>
            </div>
            <div className="row">
              <div className="col-md-6 col-sm-6">
                <div className="policy_item">
                  <div className="title_wrap">
                    <div className="item_icon"><i className="fa-solid fa-hand-holding-heart"></i></div>
                    <h3 className="item_title">Reliability</h3>
                  </div>
                  <p className="mb-0">Similique sunt in culpa qui officia deserunt mollitia animi</p>
                </div>
              </div>
              <div className="col-md-6 col-sm-6">
                <div className="policy_item">
                  <div className="title_wrap">
                    <div className="item_icon"><i className="fa-solid fa-headset"></i></div>
                    <h3 className="item_title">Support</h3>
                  </div>
                  <p className="mb-0">Similique sunt in culpa qui officia deserunt mollitia animi</p>
                </div>
              </div>
              <div className="col-md-6 col-sm-6">
                <div className="policy_item">
                  <div className="title_wrap">
                    <div className="item_icon"><i className="fa-solid fa-head-side-medical"></i></div>
                    <h3 className="item_title">Reliability</h3>
                  </div>
                  <p className="mb-0">Similique sunt in culpa qui officia deserunt mollitia animi</p>
                </div>
              </div>
              <div className="col-md-6 col-sm-6">
                <div className="policy_item">
                  <div className="title_wrap">
                    <div className="item_icon"><i className="fa-solid fa-shield-halved"></i></div>
                    <h3 className="item_title">Confidentiality</h3>
                  </div>
                  <p className="mb-0">Similique sunt in culpa qui officia deserunt mollitia animi</p>
                </div>
              </div>
            </div>
            <div className="btn_wrap pb-0">
              <Link className="btn btn-primary" href="page-contact">
                <span className="btn_text" data-text="Get A Consultation">Get A Consultation</span>
                <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section className="work_process_section section_space_lg">
    <div className="container">
      <div className="section_heading text-center">
        <h2 className="section_heading_text">Counseling Process</h2>
        <p className="section_heading_description mb-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit  ut elit tellus, luctus nec ullamcorper mattis</p>
      </div>
      <div className="row">
        <div className="col-lg-3 col-md-6 col-sm-6">
          <div className="work_process_item">
            <div className="serial_number">01</div>
            <h3 className="item_title">Request on the site</h3>
            <p className="mb-0">Sed ut perspiciatis unde omnis iste natus error sit voluptatem</p>
          </div>
        </div>
        <div className="col-lg-3 col-md-6 col-sm-6">
          <div className="work_process_item">
            <div className="serial_number">02</div>
            <h3 className="item_title">Timing</h3>
            <p className="mb-0">Sed ut perspiciatis unde omnis iste natus error sit voluptatem</p>
          </div>
        </div>
        <div className="col-lg-3 col-md-6 col-sm-6">
          <div className="work_process_item">
            <div className="serial_number">03</div>
            <h3 className="item_title">Conducting a session</h3>
            <p className="mb-0">Sed ut perspiciatis unde omnis iste natus error sit voluptatem</p>
          </div>
        </div>
        <div className="col-lg-3 col-md-6 col-sm-6">
          <div className="work_process_item">
            <div className="serial_number">04</div>
            <h3 className="item_title">Satisfied review</h3>
            <p className="mb-0">Sed ut perspiciatis unde omnis iste natus error sit voluptatem</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section className="pricing_section section_space_lg bg_primary_light decoration_wrapper">
    <div className="container">
      <div className="section_heading text-center">
        <h2 className="section_heading_text">Pricing Plans</h2>
        <p className="section_heading_description mb-0">Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
      </div>
      <div className="row justify-content-center">
        <div className="col-lg-4">
          <div className="pricing_item">
            <h3 className="pricing_heading">Light Session</h3>
            <div className="pricing_price_value">
              <span className="pricing_monthly">$150 <sub>Per Month</sub></span>
            </div>
            <hr/>
            <ul className="info_list unordered_list_block">
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                <span className="info_text">6 Session Therapy</span>
              </li>
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                <span className="info_text">Duration 30 Minutes</span>
              </li>
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                <span className="info_text">Group Meetting</span>
              </li>
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                <span className="info_text">Personal Meeting</span>
              </li>
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                <span className="info_text">Support 24 Hours</span>
              </li>
            </ul>
            <div className="btn_wrap pb-0 text-center">
              <Link className="btn btn-outline-primary" href="#!">
                <span className="btn_text" data-text="Buy Now">Buy Now</span>
                <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
              </Link>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="pricing_item">
            <h3 className="badge_popular">Most Popular</h3>
            <h4 className="pricing_heading">Standart Session</h4>
            <div className="pricing_price_value">
              <span className="pricing_monthly">$250 <sub>Per Month</sub></span>
            </div>
            <hr/>
            <ul className="info_list unordered_list_block">
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                <span className="info_text">10 Session Therapy</span>
              </li>
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                <span className="info_text">Duration 30 Minutes</span>
              </li>
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                <span className="info_text">Group Meetting</span>
              </li>
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                <span className="info_text">Personal Meeting</span>
              </li>
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                <span className="info_text">Support 24 Hours</span>
              </li>
            </ul>
            <div className="btn_wrap pb-0 text-center">
              <Link className="btn btn-primary" href="#!">
                <span className="btn_text" data-text="Buy Now">Buy Now</span>
                <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
              </Link>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="pricing_item">
            <h3 className="pricing_heading">Individual Session</h3>
            <div className="pricing_price_value">
              <span className="pricing_monthly">$400 <sub>Per Month</sub></span>
            </div>
            <hr/>
            <ul className="info_list unordered_list_block">
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i>
                </span>
                <span className="info_text">1 Year Therapy</span>
              </li>
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                <span className="info_text">Duration 30 Minutes</span>
              </li>
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                <span className="info_text">Group Meetting</span>
              </li>
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                <span className="info_text">Personal Meeting</span>
              </li>
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
                <span className="info_text">Support 24 Hours</span>
              </li>
            </ul>
            <div className="btn_wrap pb-0 text-center">
              <Link className="btn btn-outline-primary" href="#!">
                <span className="btn_text" data-text="Buy Now">Buy Now</span>
                <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="decoration_item shape_leaf_1">
      <img src="/images/shapes/shape_leaf_right_top.svg" alt="Shape Leaf - Talking Minds - Psychotherapist React NextJs Template" />
    </div>
    <div className="decoration_item shape_leaf_2">
      <img src="/images/shapes/shape_leaf_left_bottom.svg" alt="Shape Leaf - Talking Minds - Psychotherapist React NextJs Template" />
    </div>
  </section>

  <section className="consultation_section section_space_lg">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <div className="image_widget">
            <img src="/images/about/about_image_11-min.jpg" alt="About Image - Talking Minds – Psychotherapist React NextJs Template" />
            <div className="image_shape bg_secondary_light"></div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="section_heading">
            <h2 className="section_heading_text mb-0">Take Care of Your Mental Health</h2>
          </div>
          <div className="row">
            <div className="col-md-6">
              <div className="form-group">
                <label htmlFor="input_name">Name</label>
                <input id="input_name" className="form-control" type="text" name="name" placeholder="Your Name" />
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-group">
                <label htmlFor="input_phone">Phone</label>
                <input id="input_phone" className="form-control" type="tel" name="phone" placeholder="Mobile phone number" />
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-group">
                <label htmlFor="select_therapy">Section</label>
                <select id="select_therapy" className="form-select" aria-label="Therapy Select Options">
                  <option value="SelectTherapy">Select Therapy</option>
                  <option value="Therapy One">Therapy One</option>
                  <option value="Therapy Two">Therapy Two</option>
                  <option value="Therapy Three">Therapy Three</option>
                </select>
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-group">
                <label htmlFor="input_calendar">Phone</label>
                <input id="input_calendar" className="form-control" type="date" name="date" />
              </div>
            </div>
          </div>
          <div className="btn_wrap pb-0">
            <button type="submit" className="btn btn-primary">
              <span className="btn_text" data-text="Get A Consultation">Get A Consultation</span>
              <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>

    </>
  );
};
export default ServiceGrid
