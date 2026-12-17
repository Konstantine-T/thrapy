import Link from "next/link";
import Menu from "./Menu";
import MobileMenu from "./MobileMenu";
import styles from "./Header1.module.css";

// Phones and tablets get the emblem alone; the full-width file has wide empty
// margins that push it away from the corner.
function Logo() {
  return (
    <Link href="/" className={styles.logoLink} aria-label="მთავარი გვერდი">
      <picture>
        <source
          media="(max-width: 991px)"
          srcSet="/images/site_logo/esgovlogo-mark.png"
        />
        <img
          src="/images/site_logo/esgovlogo.png"
          alt=""
          className={styles.logoImage}
        />
      </picture>
    </Link>
  );
}

function BurgerButton({ isOpen, onClick }) {
  return (
    <button
      type="button"
      className={styles.burger}
      aria-label="მენიუს გახსნა"
      aria-expanded={isOpen}
      aria-controls="mobile-menu"
      onClick={onClick}
    >
      <span />
      <span />
      <span />
    </button>
  );
}

export default function Header1({
  scroll,
  isMobileMenu,
  handleMobileMenu,
  closeMobileMenu,
  isSearch,
  handleSearch,
}) {
  return (
    <>
      <header
        className={`main-header header-style2 ${styles.header} ${
          isSearch ? "moblie-search-active" : ""
        }`}
      >
        <div className="header-lower">
          <div className="container">
            {/* Main box */}
            <div className="main-wrapper">
              <div className={`logo-box ${styles.brand}`}>
                <div className="logo">
                  <Logo />
                </div>
              </div>

              <div className="nav-wrapper">
                <nav className="nav main-list">
                  <Menu />
                </nav>
              </div>
              <BurgerButton isOpen={isMobileMenu} onClick={handleMobileMenu} />
              {/* <div className="outer-box">
            <Link className="btn_hotline d-none d-md-block" href="tel:+123456789">
              <span className="btn_icon">
                <i className="fas fa-phone text-white"></i>
              </span>
              <span className="btn_text">+880-1680-6361-89</span>
            </Link>
            <div className="mobile-nav-toggler"><span className="icon fas fa-bars"></span></div>
          </div> */}
            </div>
          </div>
        </div>
        {/* Header Search */}
        {/*    <div className="search-popup">
      <span className="search-back-drop" onClick={handleSearch} />
      <button className="close-search" onClick={handleSearch}><span className="fa fa-times" /></button>
      <div className="search-inner">
        <form method="post" action="">
          <div className="form-group">
            <input type="search" name="search-field" placeholder="Search..." required />
            <button type="submit"><i className="fa fa-search" /></button>
          </div>
        </form>
      </div>
    </div>*/}
        {/* End Header Search */}
        {/* Sticky Header  */}
        <div
          className={`sticky-header ${
            scroll ? "fixed-header animated slideInDown" : ""
          }`}
        >
          <div className="container">
            <div className="inner-container">
              {/*Logo*/}
              <div className={`logo ${styles.stickyBrand}`}>
                <Logo />
              </div>
              {/*Right Col*/}
              <div className="nav-wrapper">
                {/* Main Menu */}
                <nav className="main-list">
                  <div className="navbar-collapse show collapse clearfix">
                    <Menu />
                  </div>
                </nav>
                {/* Main Menu End*/}
                <BurgerButton
                  isOpen={isMobileMenu}
                  onClick={handleMobileMenu}
                />
              </div>
            </div>
          </div>
        </div>
        {/* End Sticky Menu */}
      </header>
      <MobileMenu isOpen={isMobileMenu} onClose={closeMobileMenu} />
    </>
  );
}
