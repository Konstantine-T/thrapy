import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

const swiperOptions = {
  modules: [Autoplay, Pagination, Navigation],
  slidesPerView: 2,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  pagination: {
    clickable: true,
  },
  loop: true,
  
};
const Testimonial = () => {
  return (
  <>
  <section className="testimonial_section section_space_lg">
    <div className="container">
      <div className="section_heading text-center">
        <h2 className="section_heading_text">What Patients Say</h2>
        <p className="section_heading_description mb-0">Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
      </div>
      <div className="testimonial_carousel">
        <Swiper {...swiperOptions} className="carousel_2col">
          {/* Services Block */}
          <SwiperSlide className="carousel_item">
            <div className="testimonial_item">
              <ul className="rating_star unordered_list">
                <li><i className="fa-solid fa-star"></i></li>
                <li><i className="fa-solid fa-star"></i></li>
                <li><i className="fa-solid fa-star"></i></li>
                <li><i className="fa-solid fa-star"></i></li>
                <li><i className="fa-solid fa-star"></i></li>
              </ul>
              <div className="author_box">
                <div className="author_box_image">
                  <img src="/images/meta/author_image_1.png" alt="Reviewer Image - Talking Minds - Psychotherapist React NextJs Template" />
                </div>
                <div className="author_box_content">
                  <h3 className="author_box_name">Kerry Banks</h3>
                  <span className="author_box_designation">Housewife</span>
                </div>
              </div>
              <p className="mb-0">Lorem Ipsum is simply dummy text of the printing and typesetting text industry. Lorem Ipsum has been the industry's standard dumm ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
            </div>
          </SwiperSlide>
          {/* Services Block */}
          <SwiperSlide className="carousel_item">
            <div className="testimonial_item">
              <ul className="rating_star unordered_list">
                <li><i className="fa-solid fa-star"></i></li>
                <li><i className="fa-solid fa-star"></i></li>
                <li><i className="fa-solid fa-star"></i></li>
                <li><i className="fa-solid fa-star"></i></li>
                <li><i className="fa-solid fa-star"></i></li>
              </ul>
              <div className="author_box">
                <div className="author_box_image">
                  <img src="/images/meta/author_image_1.png" alt="Reviewer Image - Talking Minds - Psychotherapist React NextJs Template" />
                </div>
                <div className="author_box_content">
                  <h3 className="author_box_name">Kerry Banks</h3>
                  <span className="author_box_designation">Housewife</span>
                </div>
              </div>
              <p className="mb-0">Lorem Ipsum is simply dummy text of the printing and typesetting text industry. Lorem Ipsum has been the industry's standard dumm ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. </p>
            </div>
          </SwiperSlide>
          <SwiperSlide className="carousel_item">
            <div className="testimonial_item">
              <ul className="rating_star unordered_list">
                <li><i className="fa-solid fa-star"></i></li>
                <li><i className="fa-solid fa-star"></i></li>
                <li><i className="fa-solid fa-star"></i></li>
                <li><i className="fa-solid fa-star"></i></li>
                <li><i className="fa-solid fa-star"></i></li>
              </ul>
              <div className="author_box">
                <div className="author_box_image">
                  <img src="/images/meta/author_image_1.png" alt="Reviewer Image - Talking Minds - Psychotherapist React NextJs Template"/>
                </div>
                <div className="author_box_content">
                  <h3 className="author_box_name">Kerry Banks</h3>
                  <span className="author_box_designation">Housewife</span>
                </div>
              </div>
              <p className="mb-0">
                Lorem Ipsum is simply dummy text of the printing and typesetting text industry. Lorem Ipsum has been the industry's standard dumm ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. 
              </p>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  </section>
  </>
  );
};
export default Testimonial
