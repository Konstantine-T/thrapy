import Link from "next/link";
import { useState } from 'react';

const Faq = () => {
  const [isActive, setIsActive] = useState({
      status: false,
      key: 1,
  })

  const handleClick = (key) => {
      if (isActive.key === key) {
          setIsActive({
              status: false,
          })
      } else {
          setIsActive({
              status: true,
              key,
          })
      }
  }
  return (
    <>

    <section className="faq_section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="images_group_widget">
              <ul className="unordered_list">
                <li>
                  <img src="/images/about/about_image_2-min.png" alt="Talking Minds - Psychotherapist React NextJs Template"/>
                  <img src="/images/about/about_image_4-min.png" alt="Talking Minds - Psychotherapist React NextJs Template"/>
                </li>
                <li>
                  <img src="/images/about/about_image_3-min.png" alt="Talking Minds - Psychotherapist React NextJs Template"/>
                  <img src="/images/about/about_image_5-min.png" alt="Talking Minds - Psychotherapist React NextJs Template"/>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="ps-lg-5">
              <div className="section_heading mb-lg-4 mb-2">
                <h2 className="section_heading_text mb-0">
                  The most popular questions to discuss mental health
                </h2>
              </div>
              <div className="accordion faq-box-style1" id="faq_accordion">
                <ul className="accordion-box">
                  {/* Block */}
                  <li className="accordion block">
                    <div className={isActive.key == 1 ? "acc-btn active" : "acc-btn"} onClick={() => handleClick(1)}>
                      What is mental health?
                      <div className="icon fas fa-plus"></div>
                    </div>
                    <div className={isActive.key == 1 ? "acc-content current" : "acc-content"}>
                      <div className="content">
                        <div className="text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</div>
                      </div>
                    </div>
                  </li>
                  {/* Block */}
                  <li className="accordion block">
                    <div className={isActive.key == 2 ? "acc-btn active" : "acc-btn"} onClick={() => handleClick(2)}>
                      What do I do if the support doesn't help?
                      <div className="icon fas fa-plus"></div>
                    </div>
                    <div className={isActive.key == 2 ? "acc-content current" : "acc-content"}>
                      <div className="content">
                        <div className="text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</div>
                      </div>
                    </div>
                  </li>
                  {/* Block */}
                  <li className="accordion block">
                    <div className={isActive.key == 3 ? "acc-btn active" : "acc-btn"} onClick={() => handleClick(3)}>
                      Can you prevent mental health problems?
                      <div className="icon fas fa-plus"></div>
                    </div>
                    <div className={isActive.key == 3 ? "acc-content current" : "acc-content"}>
                      <div className="content">
                        <div className="text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</div>
                      </div>
                    </div>
                  </li>
                  {/* Block */}
                  <li className="accordion block mb-0">
                    <div className={isActive.key == 4 ? "acc-btn active" : "acc-btn"} onClick={() => handleClick(4)}>
                      What are the 7 components of mental health?
                      <div className="icon fas fa-plus"></div>
                    </div>
                    <div className={isActive.key == 4 ? "acc-content current" : "acc-content"}>
                      <div className="content">
                        <div className="text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</div>
                      </div>
                    </div>
                  </li>
                  {/* Block */}
                  <li className="accordion block mb-0">
                    <div className={isActive.key == 5 ? "acc-btn active" : "acc-btn"} onClick={() => handleClick(5)}>
                      Are there cures for mental health problems?
                      <div className="icon fas fa-plus"></div>
                    </div>
                    <div className={isActive.key == 5 ? "acc-content current" : "acc-content"}>
                      <div className="content">
                        <div className="text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</div>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    </>
  );
};
export default Faq
