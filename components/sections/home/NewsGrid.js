import Link from "next/link"

const NewsGrid = () => {
  return (
    <>

<section className="blog_section section_space_lg">
          <div className="container">
            <div className="section_heading">
              <div className="row align-items-center">
                <div className="col-md-6">
                  <h2 className="section_heading_text mb-0">Latest Articles</h2>
                </div>
                <div className="col-md-6 d-none d-md-flex justify-content-end">
                  <Link className="btn btn-primary" href="news-grid">
                    <span className="btn_text" data-text="Read More Articles">Read More Articles</span>
                    <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="row justify-content-center">
              <div className="col-lg-4 col-md-6 col-sm-6">
                <div className="blog_item">
                  <div className="blog_image">
                    <Link className="blog_image_wrap" href="news-details"><img src="/images/blogs/blog_image_1-min.jpg" alt="Talking Minds - The pros and cons of group psychotherapy" /></Link>
                  </div>
                  <div className="blog_content">
                    <ul className="post_category unordered_list">
                      <li><Link href="#!">Family Problem</Link></li>
                    </ul>
                    <ul className="post_meta unordered_list">
                      <li>26 July 2023</li>
                      <li><Link href="#!">120 Views</Link></li>
                      <li><Link href="#!">No Comments</Link></li>
                    </ul>
                    <h3 className="item_title"><Link href="news-details">The pros and cons of group psychotherapy</Link></h3>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Sunt in similique  culpa qui officia deserunt.</p>
                    <Link className="btn-link" href="news-details">
                      <span className="btn_text">Read More</span>
                      <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-6">
                <div className="blog_item">
                  <div className="blog_image">
                    <Link className="blog_image_wrap" href="news-details"><img src="/images/blogs/blog_image_2-min.jpg" alt="Talking Minds - Top seven challenges in counselling children" /></Link>
                  </div>
                  <div className="blog_content">
                    <ul className="post_category unordered_list">
                      <li><Link href="#!">Family Problem</Link></li>
                    </ul>
                    <ul className="post_meta unordered_list">
                      <li>26 July 2023</li>
                      <li><Link href="#!">120 Views</Link></li>
                      <li><Link href="#!">No Comments</Link></li>
                    </ul>
                    <h3 className="item_title"><Link href="news-details">Top seven challenges in counselling children</Link></h3>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Sunt in similique  culpa qui officia deserunt.</p>
                    <Link className="btn-link" href="news-details">
                      <span className="btn_text">Read More</span>
                      <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-6">
                <div className="blog_item">
                  <div className="blog_image">
                    <Link className="blog_image_wrap" href="news-details"><img src="/images/blogs/blog_image_3-min.jpg" alt="Talking Minds - Actions, types and tips for finding group therapy" /></Link>
                  </div>
                  <div className="blog_content">
                    <ul className="post_category unordered_list">
                      <li><Link href="#!">Family Problem</Link></li>
                    </ul>
                    <ul className="post_meta unordered_list">
                      <li>26 July 2023</li>
                      <li><Link href="#!">120 Views</Link></li>
                      <li><Link href="#!">No Comments</Link></li>
                    </ul>
                    <h3 className="item_title"><Link href="news-details">Actions, types and tips for finding group therapy</Link></h3>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Sunt in similique  culpa qui officia deserunt.</p>
                    <Link className="btn-link" href="news-details">
                      <span className="btn_text">Read More</span>
                      <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="btn_wrap pb-0 text-center d-md-none d-block">
              <Link className="btn btn-primary" href="news-grid">
                <span className="btn_text" data-text="Read More Articles">Read More Articles</span>
                <span className="btn_icon"><i className="fa-solid fa-arrow-up-right"></i></span>
              </Link>
            </div>
          </div>
        </section>

    </>
  );
};
export default NewsGrid
