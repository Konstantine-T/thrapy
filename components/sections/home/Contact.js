import Link from "next/link"

const About = () => {
  return (
    <>

    <section className="consultation_section">
      <div className="container">
        <div className="consultation_form bg_primary_light decoration_wrapper">
          <div className="section_heading text-center">
            <h2 className="section_heading_text mb-0"><span className="d-md-block">Get your first free</span> online consultation </h2>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-4">
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-7">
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
                      <option >Select Therapy</option>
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
              <div className="btn_wrap pb-0 text-center">
                <button type="submit" className="btn btn-primary">
                  <span className="btn_text" data-text="Get A Consultation">Get A Consultation</span>
                  <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
                </button>
              </div>
            </div>
          </div>
          <div className="decoration_item shape_leaf_1">
            <img src="/images/shapes/shape_leaf_right_top.svg" alt="Shape Leaf - Talking Minds - Psychotherapist React NextJs Template" />
          </div>
          <div className="decoration_item shape_leaf_2">
            <img src="/images/shapes/shape_leaf_left_bottom.svg" alt="Shape Leaf - Talking Minds - Psychotherapist React NextJs Template" />
          </div>
        </div>
      </div>
    </section>

    </>
  );
};
export default About
