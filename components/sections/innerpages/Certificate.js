import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

const swiperOptions = {
  modules: [Autoplay, Pagination, Navigation],
  slidesPerView: 3,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  pagination: {
    clickable: true,
  },
  loop: true,
  breakpoints:{
    320: {
      slidesPerView: 1,
      spaceBetween: 30,
    },
    575: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    767: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    991: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
    1199: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  }
  
};
const Certificate = () => {
  return (
  <>
  <section className="certificate_section section_space_lg pb-0">
    <div className="container">
      <div className="section_heading text-center">
        <h2 className="section_heading_text">Certificates</h2>
        <p className="section_heading_description mb-0 ">Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
      </div>
      <Swiper {...swiperOptions} className="certificates_carousel zoom-gallery wow fadeInUp">
        {/* Certificate Block */}
        <SwiperSlide className="carousel_item">
          <div className="col- carousel_item">
            <Link className="certificate_image popup_image" data-cursor-text="Scroll" href="/images/certificate/certificate_image_1-min.jpg">
              <img src="/images/certificate/certificate_image_1-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template"/>
            </Link>
          </div>  
        </SwiperSlide>
        {/* Certificate Block */}
        <SwiperSlide className="carousel_item">
          <div className="col- carousel_item">
            <Link className="certificate_image popup_image" data-cursor-text="Scroll" href="/images/certificate/certificate_image_2-min.jpg">
              <img src="/images/certificate/certificate_image_2-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template"/>
            </Link>
          </div>
        </SwiperSlide>
        {/* Certificate Block */}
        <SwiperSlide className="carousel_item">
          <div className="col- carousel_item">
            <Link className="certificate_image popup_image" data-cursor-text="Scroll" href="/images/certificate/certificate_image_3-min.jpg">
              <img src="/images/certificate/certificate_image_3-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template"/>
            </Link>
          </div>
        </SwiperSlide>
        {/* Certificate Block */}
        <SwiperSlide className="carousel_item">
          <div className="col- carousel_item">
            <Link className="certificate_image popup_image" data-cursor-text="Scroll" href="/images/certificate/certificate_image_1-min.jpg">
              <img src="/images/certificate/certificate_image_1-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template"/>
            </Link>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
  </>
  );
};
export default Certificate
