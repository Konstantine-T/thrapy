import Link from "next/link";

const Work = () => {
  return (
    <>

  <section className="work_process_section section_space_lg">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6 order-lg-last">
          <div className="images_group_widget">
            <ul className="unordered_list">
              <li>
                <img src="/images/about/about_image_6-min.png" alt="Talking Minds - Psychotherapist React NextJs Template" />
                <img src="/images/about/about_image_7-min.png" alt="Talking Minds - Psychotherapist React NextJs Template" />
              </li>
              <li>
                <img src="/images/about/about_image_8-min.png" alt="Talking Minds - Psychotherapist React NextJs Template" />
                <img src="/images/about/about_image_9-min.png" alt="Talking Minds - Psychotherapist React NextJs Template" />
              </li>
            </ul>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="section_heading">
            <h2 className="section_heading_text mb-0">Stages of consultation with patients on mental health</h2>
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

    </>
  );
};
export default Work
