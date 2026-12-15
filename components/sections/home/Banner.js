import Link from "next/link";
import dynamic from "next/dynamic";
const CounterUp = dynamic(() => import("@/components/elements/CounterUp"), {
  ssr: false,
});

const Banner = () => {
  return (
    <>
      <section className="hero_section decoration_wrapper">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="hero_content_wrap">
                <h1 className="heading_text">
                  აქ იქნება ჩვენი სურვილისამებრ განთავსებული ტექსტი და სურათი
                </h1>
                <p className="heading_description">
                  მთავარი გვერდის პირველი ბანერი სადაც შესაბამისი ინფო იქნება
                  განთავსებული
                </p>
                <ul className="btns_group unordered_list">
                  <li>
                    <Link className="btn btn-primary" href="page-contact">
                      <span className="btn_text" data-text="Get A Consultation">
                        Get A Consultation
                      </span>
                      <span className="btn_icon">
                        <i className="fa-solid fa-arrow-up-right"></i>
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="btn btn-outline-secondary"
                      href="page-about"
                    >
                      <span className="btn_text" data-text="Learn More">
                        Learn More
                      </span>
                      <span className="btn_icon">
                        <i className="fa-solid fa-arrow-up-right"></i>
                      </span>
                    </Link>
                  </li>
                </ul>
                <ul className="hero_section_counter unordered_list">
                  <li>
                    <div className="counter_item">
                      <div className="counter_value mb-0">
                        <span className="odometer">
                          <CounterUp count={20} time={3} />
                        </span>
                        <span>+</span>
                      </div>
                      <hr />
                      <p className="counter_description mb-0">
                        The years of our experience
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="counter_item">
                      <div className="counter_value mb-0">
                        <span className="odometer">
                          <CounterUp count={840} time={3} />
                        </span>
                        <span>+</span>
                      </div>
                      <hr />
                      <p className="counter_description mb-0">
                        Patients received help this year
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="counter_item">
                      <div className="counter_value mb-0">
                        <span className="odometer">
                          <CounterUp count={98} time={3} />
                        </span>
                        <span>%</span>
                      </div>
                      <hr />
                      <p className="counter_description mb-0">
                        Client improved their condition
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero_image_wrap">
                <img
                  src="/images/hero/hero_image_1-min.jpg"
                  alt="Talking Minds – Psychotherapist React NextJs Template"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="decoration_item shape_blur_shadow"></div>
        <div className="decoration_item shape_leaf">
          <img
            src="/images/shapes/shape_leaf_left_top.svg"
            alt="Shape Leaf - Talking Minds - Psychotherapist React NextJs Template"
          />
        </div>
      </section>
    </>
  );
};
export default Banner;
