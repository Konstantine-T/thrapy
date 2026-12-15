import Link from "next/link";

const ContactDetail = () => {
  return (
    <>

        <section className="contact_section section_space_lg pb-0">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <div className="section_heading">
                  <h2 className="section_heading_text">Contact Info</h2>
                  <p className="section_heading_description mb-0 ">If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden </p>
                </div>
                <div className="row">
                  <div className="col-md-6 col-sm-6">
                    <div className="contact_info_box">
                      <div className="item_icon"><i className="fas fa-phone"></i></div>
                      <div className="item_contact">
                        <h3 className="item_title">Phone</h3>
                        <ul className="info_list unordered_list_block">
                          <li><span className="info_text">+880-1680-6361-89</span></li>
                          <li><span className="info_text">+1-234-56-78-123</span></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-6">
                    <div className="contact_info_box">
                      <div className="item_icon"><i className="fas fa-envelope"></i></div>
                      <div className="item_contact">
                        <h3 className="item_title">Email</h3>
                        <ul className="info_list unordered_list_block">
                          <li><span className="info_text">info@talkingminds.com</span></li>
                          <li><span className="info_text">contact@talkingminds.com</span></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-6">
                    <div className="contact_info_box">
                      <div className="item_icon"><i className="fas fa-location-dot"></i></div>
                      <div className="item_contact">
                        <h3 className="item_title">Address</h3>
                        <ul className="info_list unordered_list_block">
                          <li><span className="info_text">49, Caradon Hill, </span></li>
                          <li><span className="info_text">ULBSTER</span></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 col-sm-6">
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
              <div className="col-lg-6">
                <div className="gmap_canvas">
                  <iframe src="https://maps.google.com/maps?q=2880%20Broadway,%20New%20York&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="consultation_section section_space_lg">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="image_widget">
                  <img src="/images/about/about_image_17-min.jpg" alt="About Image - Talking Minds – Psychotherapist React NextJs Template" />
                  <div className="image_shape bg_secondary_light"></div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="section_heading">
                  <h2 className="section_heading_text mb-0">Take Care of Your Mental Health </h2>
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
                        <option>Select Therapy</option>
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
export default ContactDetail
