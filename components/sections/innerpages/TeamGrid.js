import Link from "next/link";
import dynamic from 'next/dynamic';
const CounterUp = dynamic(() => import('@/components/elements/CounterUp'), {
    ssr: false,
})

const TeamGrid = () => {
  return (
    <>

  <section className="team_section section_space_lg">
    <div className="container">
      <div className="row justify-content-lg-between align-items-lg-end">
        <div className="col-lg-5">
          <div className="section_heading mb-lg-4 mb-2">
            <h2 className="section_heading_text">Meet Our Doctors</h2>
            <p className="section_heading_description mb-0 ">Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. </p>
          </div>
        </div>
        <div className="col-lg-6">
          <ul className="team_funfact unordered_list justify-content-lg-end text-center mb-lg-2 mb-3">
            <li>
              <div className="counter_item">
                <div className="counter_value">
                  <span className="odometer" data-count=""><CounterUp count={12} time={3} /></span>
                  <span>+</span>
                </div>
                <h3 className="counter_title mb-0">Qualified Specialists</h3>
              </div>
            </li>
            <li>
              <div className="counter_item">
                <div className="counter_value">
                  <span className="odometer" data-count=""><CounterUp count={99} time={3} /></span>
                  <span>%</span>
                </div>
                <h3 className="counter_title mb-0">Effectiveness of Therapy</h3>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="team_item">
            <div className="team_memder_image">
              <img src="/images/team/professional_img_1-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template" />
            </div>
            <div className="team_memder_info text-center">
              <h3 className="team_memder_designation">Family psychologist, Psy. D</h3>
              <h4 className="team_memder_name">Julian Rogers</h4>
              <ul className="social_links unordered_list justify-content-center">
                <li><Link href="#!"><i className="fa-brands fa-facebook-f"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-instagram"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-twitter"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-whatsapp"></i></Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="team_item">
            <div className="team_memder_image">
              <img src="/images/team/professional_img_2-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template" />
            </div>
            <div className="team_memder_info text-center">
              <h3 className="team_memder_designation">Clinical psychologist, Psy. D</h3>
              <h4 className="team_memder_name">Ruth Clark</h4>
              <ul className="social_links unordered_list justify-content-center">
                <li><Link href="#!"><i className="fa-brands fa-facebook-f"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-instagram"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-twitter"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-whatsapp"></i></Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="team_item">
            <div className="team_memder_image">
              <img src="/images/team/professional_img_3-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template" />
            </div>
            <div className="team_memder_info text-center">
              <h3 className="team_memder_designation">Practicing Psychologist</h3>
              <h4 className="team_memder_name">Joseph Powers</h4>
              <ul className="social_links unordered_list justify-content-center">
                <li><Link href="#!"><i className="fa-brands fa-facebook-f"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-instagram"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-twitter"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-whatsapp"></i></Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="team_item">
            <div className="team_memder_image">
              <img src="/images/team/professional_img_4-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template" />
            </div>
            <div className="team_memder_info text-center">
              <h3 className="team_memder_designation">Practicing psychologist, Psy. D</h3>
              <h4 className="team_memder_name">Robert Johnston</h4>
              <ul className="social_links unordered_list justify-content-center">
                <li><Link href="#!"><i className="fa-brands fa-facebook-f"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-instagram"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-twitter"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-whatsapp"></i></Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="team_item">
            <div className="team_memder_image">
              <img src="/images/team/professional_img_5-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template" />
            </div>
            <div className="team_memder_info text-center">
              <h3 className="team_memder_designation">Clinical psychologist, Psy. D</h3>
              <h4 className="team_memder_name">Carmella Floyd</h4>
              <ul className="social_links unordered_list justify-content-center">
                <li><Link href="#!"><i className="fa-brands fa-facebook-f"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-instagram"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-twitter"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-whatsapp"></i></Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="team_item">
            <div className="team_memder_image">
              <img src="/images/team/professional_img_6-min.jpg" alt="Talking Minds - Psychotherapist React NextJs Template" />
            </div>
            <div className="team_memder_info text-center">
              <h3 className="team_memder_designation">Child Psychologist</h3>
              <h4 className="team_memder_name">Merryl Morton</h4>
              <ul className="social_links unordered_list justify-content-center">
                <li><Link href="#!"><i className="fa-brands fa-facebook-f"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-instagram"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-twitter"></i></Link></li>
                <li><Link href="#!"><i className="fa-brands fa-whatsapp"></i></Link></li>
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
export default TeamGrid
