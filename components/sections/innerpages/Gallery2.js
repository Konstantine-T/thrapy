import Link from "next/link";

const Gallery2 = () => {
  return (
    <>

  <section className="gallery_section section_space_lg pb-0">
    <div className="container">
      <div className="section_heading text-center">
        <h2 className="section_heading_text">Photos from our Classes</h2>
        <p className="section_heading_description mb-0">Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
      </div>

      <div className="zoom-gallery row justify-content-center">
        <div className="col-lg-4 col-md-6 col-sm-6">
          <a className="gallery_item popup_image glightbox" href="/images/gallery/gallery_image_1-min.jpg">
            <img src="/images/gallery/gallery_image_1-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template" />
          </a>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <a className="gallery_item popup_image glightbox" href="/images/gallery/gallery_image_2-min.jpg">
            <img src="/images/gallery/gallery_image_2-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template" />
          </a>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <a className="gallery_item popup_image glightbox" href="/images/gallery/gallery_image_3-min.jpg">
            <img src="/images/gallery/gallery_image_3-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template" />
          </a>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <a className="gallery_item popup_image glightbox" href="/images/gallery/gallery_image_4-min.jpg">
            <img src="/images/gallery/gallery_image_4-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template" />
          </a>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <a className="gallery_item popup_image glightbox" href="/images/gallery/gallery_image_5-min.jpg">
            <img src="/images/gallery/gallery_image_5-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template" />
          </a>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <a className="gallery_item popup_image glightbox" href="/images/gallery/gallery_image_6-min.jpg">
            <img src="/images/gallery/gallery_image_6-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template" />
          </a>
        </div>
      </div>

      <div className="btn_wrap pb-0 text-center">
        <Link className="btn btn-primary" href="page-gallery">
          <span className="btn_text" data-text="See More Photos">See More Photos</span>
          <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
        </Link>
      </div>
    </div>
  </section>

    </>
  );
};
export default Gallery2
