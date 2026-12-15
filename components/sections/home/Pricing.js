import Link from "next/link";

const Pricing = () => {
    return (
        <>

  <section className="pricing_section section_space_lg bg_primary_light decoration_wrapper">
    <div className="container">
      <div className="section_heading text-center">
        <h2 className="section_heading_text">Pricing Plans</h2>
        <p className="section_heading_description mb-0 ">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-4 col-sm-6">
          <div className="pricing_item">
            <h3 className="pricing_heading">Light Session</h3>
            <div className="pricing_price_value">
              <span className="pricing_monthly">$150 <sub>Per Month</sub></span>
              <span className="pricing_annually">$1,440 <sub>You'll Save $360</sub></span>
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
        <div className="col-lg-4 col-sm-6">
          <div className="pricing_item">
            <h3 className="badge_popular">Most Popular</h3>
            <h4 className="pricing_heading">Standart Session</h4>
            <div className="pricing_price_value">
              <span className="pricing_monthly">$250 <sub>Per Month</sub></span>
              <span className="pricing_annually">$2,400 <sub>You'll Save $600</sub></span>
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
        <div className="col-lg-4 col-sm-6">
          <div className="pricing_item">
            <h3 className="pricing_heading">Individual Session</h3>
            <div className="pricing_price_value">
              <span className="pricing_monthly">$400 <sub>Per Month</sub></span>
              <span className="pricing_annually">$3,840 <sub>You'll Save $960</sub></span>
            </div>
            <hr/>
            <ul className="info_list unordered_list_block">
              <li>
                <span className="info_icon"><i className="fa-light fa-circle-check"></i></span>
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

        </>
    );
};
export default Pricing
