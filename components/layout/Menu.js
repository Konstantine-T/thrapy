import Link from "next/link";
import { useRouter } from "next/router";

export default function Menu() {
  const router = useRouter();

  return (
    <>
      <ul className="navigation">
        <li className={router.pathname === "/" ? "current" : ""}>
          <Link href="/">მთავარი</Link>
        </li>
        <li
          className={`dropdown ${
            router.pathname === "/page-about" ||
            router.pathname.startsWith("/psychoeducation")
              ? "current"
              : ""
          }`}
        >
          <Link href="/page-about">ფსიქოგანათლება</Link>
          <ul>
            <li>
              <Link href="/psychoeducation/stress">სტრესი და მისი გავლენა</Link>
            </li>
            <li>
              <Link href="/psychoeducation/anxiety">
                შფოთვა და პანიკური შეტევები
              </Link>
            </li>
            <li>
              <Link href="/psychoeducation/burnout">პროფესიული გადაწვა</Link>
            </li>
            <li>
              <Link href="/psychoeducation/trauma">ტრავმის ბუნება</Link>
            </li>
            <li>
              <Link href="/psychoeducation/suicide-prevention">სუიციდის პრევენცია</Link>
            </li>
          </ul>
        </li>
        <li
          className={`dropdown ${
            router.pathname === "/page-contact" ? "current" : ""
          }`}
        >
          <Link href="/page-contact">
            თვითდახმარება და პრაქტიკული ტექნიკები
          </Link>
          <ul>
            <li>
              <Link href="/page-service">სტრესის მართვის ტექნიკები</Link>
            </li>
            <li>
              <Link href="/page-service-details">შფოთვის მართვა</Link>
            </li>
            <li>
              <Link href="/page-service-details2">
                პროფესიული გადაწვის პრევენცია
              </Link>
            </li>
            <li>
              <Link href="/page-service-details2">ძილის ჰიგიენა</Link>
            </li>
            <li>
              <Link href="/page-service-details2">
                ემოციური რეგულაციის ტექნიკები
              </Link>
            </li>
          </ul>
        </li>
        <li className="dropdown">
          <Link href="#">რესურსები და დახმარება</Link>
          <ul>
            <li>
              <Link href="/page-team">ონლაინ ტესტები</Link>
            </li>
            <li>
              <Link href="/page-gallery">სპეციალისტების კონტაქტები</Link>
            </li>
            <li>
              <Link href="/page-gallery">ინტერვიუები და რეალური ისტორიები</Link>
            </li>
            {/* <li className="dropdown">
              <Link href="#">Blogs</Link>
              <ul>
                <li>
                  <Link href="/news-grid">News Grid</Link>
                </li>
                <li>
                  <Link href="/news-list">News List</Link>
                </li>
                <li>
                  <Link href="/news-details">News Details</Link>
                </li>
              </ul>
            </li>
            <li>
              <Link href="/page-faq">F.A.Q.</Link>
            </li>
            <li>
              <Link href="/page-error">404 Error</Link>
            </li> */}
          </ul>
        </li>
        <li
          className={`dropdown ${
            router.pathname === "/page-contact" ||
            router.pathname.startsWith("/interactive")
              ? "current"
              : ""
          }`}
        >
          <Link href="/page-contact">ინტერაქციული ელემენტები</Link>
          <ul>
            <li>
              <Link href="/page-service">სტრესის მართვის ტექნიკები</Link>
            </li>
            <li>
              <Link href="/interactive/anxiety-screening">
                შფოთვითი აშლილობის სკრინინგი
              </Link>
            </li>
            <li>
              <Link href="/page-service-details2">
                პროფესიული გადაწვის პრევენცია
              </Link>
            </li>
            <li>
              <Link href="/page-service-details2">ძილის ჰიგიენა</Link>
            </li>
            <li>
              <Link href="/page-service-details2">
                ემოციური რეგულაციის ტექნიკები
              </Link>
            </li>
          </ul>
        </li>

        {/* <li className="dropdown">
          <Link href="#">Contact</Link>
          <ul>
            <li>
              <Link href="/page-contact">Clinic Contact</Link>
            </li>
            <li>
              <Link href="/page-contact2">Contact Information</Link>
            </li>
            <li>
              <Link href="/page-contact3">Contact Details</Link>
            </li>
          </ul>
        </li> */}
      </ul>
    </>
  );
}
