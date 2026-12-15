import Link from "next/link";

const Offers = () => {
  return (
    <>

  <section className="service_section section_space_lg bg_primary_light">
    <div className="container">
      <div className="section_heading text-center">
        <h2 className="section_heading_text">What I'm Offer</h2>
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
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="service_item">
            <div className="item_icon">
              <img src="/images/icons/icon_head_plus.svg" alt="Brain Icon - Talking Minds – Psychotherapist React NextJs Template"/>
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
              <img src="/images/icons/icon_head_children.svg" alt="Head Double Icon - Talking Minds – Psychotherapist React NextJs Template"/>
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
              <img src="/images/icons/icon_brain_plus.svg" alt="Brain Icon - Talking Minds – Psychotherapist React NextJs Template"/>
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

      <div className="btn_wrap pb-0 text-center">
        <Link className="btn btn-primary" href="page-service">
          <span className="btn_text" data-text="All Programs">All Programs</span>
          <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
        </Link>
      </div>
    </div>
  </section>

    </>
  );
};
export default Offers
