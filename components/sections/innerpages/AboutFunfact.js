import Link from "next/link";
import dynamic from 'next/dynamic'
const CounterUp = dynamic(() => import('@/components/elements/CounterUp'), {
    ssr: false,
})

const AboutFunfact = () => {
  return (
    <>

  <section className="funfact_section">
    <div className="container">
      <div className="counter_wrapper">
        <div className="row align-items-center text-center">
          <div className="col-lg-4 col-md-4 col-sm-4">
            <div className="counter_item">
              <div className="counter_value">
                <CounterUp count={20} time={3} />
                <span>+</span>
              </div>
              <h3 className="counter_title">Years of experience</h3>
              <p className="counter_description mb-0">In psychology</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-4">
            <div className="counter_item">
              <div className="counter_value">
                <CounterUp count={40} time={3} />
                <span>+</span>
              </div>
              <h3 className="counter_title">Patients received help</h3>
              <p className="counter_description mb-0">This year</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-4">
            <div className="counter_item">
              <div className="counter_value">
                <CounterUp count={98} time={3} />
                <span>%</span>
              </div>
              <h3 className="counter_title">Positive Feedback</h3>
              <p className="counter_description mb-0">From our doctors</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

    </>
  );
};
export default AboutFunfact
