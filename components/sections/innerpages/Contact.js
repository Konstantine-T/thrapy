import Link from "next/link";

const Contact = () => {
  return (
    <>

        <section className="contact_section section_space_lg">
          <div className="container">
            <div className="conatiner_box">
              <div className="section_heading mb-4">
                <div className="row justify-content-lg-between">
                  <div className="col-lg-6">
                    <h2 className="section_heading_text mb-0">Take care of your mental health now</h2>
                  </div>
                  <div className="col-lg-6">
                    <p className="section_heading_description mb-0 ps-lg-4">If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't embarrassing hidden </p>
                  </div>
                </div>
              </div>

              <div className="row justify-content-lg-between">
                <div className="col-lg-6 mb-lg-0 mb-4">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="input_name">Name</label>
                        <input id="input_name" className="form-control" type="text" name="name" placeholder="Your name" />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="input_phone">Phone</label>
                        <input id="input_phone" className="form-control" type="tel" name="phone" placeholder="Phone number" />
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-group mb-4">
                        <label htmlFor="input_message">Message</label>
                        <textarea id="input_message" className="form-control" name="comment" placeholder="Your message"></textarea>
                      </div>
                      <button type="submit" className="btn btn-primary">
                        <span className="btn_text" data-text="Get A Consultation">Get A Consultation</span>
                        <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="ps-lg-4">
                    <div className="row mb-5">
                      <div className="col-md-6">
                        <ul className="contact_info_list unordered_list_block">
                          <li>
                            <div className="item_icon"><i className="fa-solid fa-phone"></i></div>
                            <div className="item_content">
                              <h3 className="item_title">Phone Number</h3>
                              <p className="item_info mb-0">+1 234 56 78 123</p>
                            </div>
                          </li>
                          <li>
                            <div className="item_icon"><i className="fa-solid fa-fax"></i></div>
                            <div className="item_content">
                              <h3 className="item_title">Fax</h3>
                              <p className="item_info mb-0">+1 234 56 78 123</p>
                            </div>
                          </li>
                        </ul>
                      </div>
                      <div className="col-md-6">
                        <ul className="contact_info_list unordered_list_block">
                          <li>
                            <div className="item_icon"><i className="fa-solid fa-envelope"></i></div>
                            <div className="item_content">
                              <h3 className="item_title">Email</h3>
                              <p className="item_info mb-0">info@talkingminds.com</p>
                            </div>
                          </li>
                          <li>
                            <div className="item_icon"><i className="fa-solid fa-location-dot"></i></div>
                            <div className="item_content">
                              <h3 className="item_title">Location</h3>
                              <p className="item_info mb-0">49, Caradon Hill, ULBSTER</p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <h3 className="social_title">Follow Us:</h3>
                    <ul className="social_links unordered_list">
                      <li><Link className="bg-primary" href="#!"><i className="fa-brands fa-facebook-f"></i></Link></li>
                      <li><Link className="bg-primary" href="#!"><i className="fa-brands fa-instagram"></i></Link></li>
                      <li><Link className="bg-primary" href="#!"><i className="fa-brands fa-twitter"></i></Link></li>
                      <li><Link className="bg-primary" href="#!"><i className="fa-brands fa-whatsapp"></i></Link></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="gmap_canvas contact_map">
          <iframe className="rounded-0" src="https://maps.google.com/maps?q=2880%20Broadway,%20New%20York&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe>
        </div>

    </>
  );
};
export default Contact
