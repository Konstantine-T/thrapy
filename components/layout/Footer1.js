import Link from "next/link"

export default function Footer1() {
  return (
  <>

  <footer className="site_footer bg_primary">
    <div className="container">
      <div className="site_footer_content">
        <div className="row align-items-center">
          <div className="col-lg-3">
            <div className="site_logo">
              <Link className="site_link" href="/">
                <img src="/images/site_logo/site_logo_white.svg" alt="Site Logo – Talking Minds – Psychotherapist React NextJs Template" />
              </Link>
            </div>
          </div>
          <div className="col-lg-6">
            <ul className="info_list unordered_list justify-content-center">
              <li>
                <Link href="/">
                  <span className="info_icon">
                    <i className="fa-solid fa-circle"></i>
                  </span>
                  <span className="info_text">Home</span>
                </Link>
              </li>
              <li>
                <Link href="page-about">
                  <span className="info_icon">
                    <i className="fa-solid fa-circle"></i>
                  </span>
                  <span className="info_text">About</span>
                </Link>
              </li>
              <li>
                <Link href="page-service">
                  <span className="info_icon">
                    <i className="fa-solid fa-circle"></i>
                  </span>
                  <span className="info_text">Program</span>
                </Link>
              </li>
              <li>
                <Link href="blog.html">
                  <span className="info_icon">
                    <i className="fa-solid fa-circle"></i>
                  </span>
                  <span className="info_text">Blog</span>
                </Link>
              </li>
              <li>
                <Link href="page-gallery">
                  <span className="info_icon">
                    <i className="fa-solid fa-circle"></i>
                  </span>
                  <span className="info_text">Gallery</span>
                </Link>
              </li>
              <li>
                <Link href="page-contact">
                  <span className="info_icon">
                    <i className="fa-solid fa-circle"></i>
                  </span>
                  <span className="info_text">Contacts</span>
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-lg-3">
            <ul className="social_links unordered_list justify-content-center justify-content-lg-end">
              <li><Link href="#!"><i className="fa-brands fa-facebook-f"></i></Link></li>
              <li><Link href="#!"><i className="fa-brands fa-instagram"></i></Link></li>
              <li><Link href="#!"><i className="fa-brands fa-twitter"></i></Link></li>
              <li><Link href="#!"><i className="fa-brands fa-whatsapp"></i></Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="copyright_widget text-center">
        <p className="copyright_text m-0">Copyrights © <b>TalkingMinds</b> Template All rights reserved</p>
      </div>
    </div>
  </footer>




  </>
  )
}
