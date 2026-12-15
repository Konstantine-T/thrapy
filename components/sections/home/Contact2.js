import Link from "next/link"

const Contact2 = () => {
  return (
    <>

    <section className="contact_section section_space_lg">
      <div className="container">
        <div className="row align-items-center justify-content-lg-between">
          <div className="col-lg-5">
            <div className="section_heading mb-lg-5">
              <h2 className="section_heading_text">Contact Info</h2>
              <p className="section_heading_description mb-0">If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing </p>
            </div>
            <div className="row">
              <div className="col-md-6 col-sm-6">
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
              <div className="col-md-6 col-sm-6">
                <ul className="contact_info_list unordered_list_block">
                  <li>
                    <div className="item_icon">
                      <i className="fa-solid fa-envelope"></i>
                    </div>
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
            <div className="office_hour_list bg_primary_light mt-5">
              <h3 className="area_title">Working Time</h3>
              <ul className="unordered_list_block">
                <li>
                  <span>Monday - Friday:</span>
                  <span>8 am - 5 pm</span>
                </li>
                <li>
                  <span>Saturday - Sunday</span>
                  <span>9 am - 2 pm</span>
                </li>
              </ul>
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

    </>
  );
};
export default Contact2
