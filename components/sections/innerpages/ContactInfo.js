import Link from "next/link";

const ContactInfo = () => {
  return (
    <>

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

        <div className="gmap_canvas contact_map">
          <iframe className="rounded-0" src="https://maps.google.com/maps?q=2880%20Broadway,%20New%20York&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe>
        </div>

    </>
  );
};
export default ContactInfo
