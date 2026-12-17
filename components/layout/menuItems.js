// The site navigation. The desktop menu (Menu.js) and the phone drawer
// (MobileMenu.js) both render from this list, so a link is added or renamed
// in one place.
//
// `section` marks a group as the current one on every page under that path.
export const menuItems = [
  { label: "მთავარი", href: "/" },
  {
    label: "ფსიქოგანათლება",
    href: "/page-about",
    section: "/psychoeducation",
    children: [
      { label: "სტრესი და მისი გავლენა", href: "/psychoeducation/stress" },
      { label: "შფოთვა და პანიკური შეტევები", href: "/psychoeducation/anxiety" },
      { label: "პროფესიული გადაწვა", href: "/psychoeducation/burnout" },
      { label: "ტრავმის ბუნება", href: "/psychoeducation/trauma" },
      {
        label: "სუიციდის პრევენცია",
        href: "/psychoeducation/suicide-prevention",
      },
    ],
  },
  {
    label: "თვითდახმარება და პრაქტიკული ტექნიკები",
    href: "/page-contact",
    children: [
      { label: "სტრესის მართვის ტექნიკები", href: "/page-service" },
      { label: "შფოთვის მართვა", href: "/page-service-details" },
      { label: "პროფესიული გადაწვის პრევენცია", href: "/page-service-details2" },
      { label: "ძილის ჰიგიენა", href: "/page-service-details2" },
      { label: "ემოციური რეგულაციის ტექნიკები", href: "/page-service-details2" },
    ],
  },
  {
    label: "რესურსები და დახმარება",
    href: "#",
    children: [
      { label: "ონლაინ ტესტები", href: "/page-team" },
      { label: "სპეციალისტების კონტაქტები", href: "/page-gallery" },
      { label: "ინტერვიუები და რეალური ისტორიები", href: "/page-gallery" },
    ],
  },
  {
    label: "ინტერაქციული ელემენტები",
    href: "/page-contact",
    section: "/interactive",
    children: [
      { label: "სტრესის მართვის ტექნიკები", href: "/page-service" },
      {
        label: "შფოთვითი აშლილობის სკრინინგი",
        href: "/interactive/anxiety-screening",
      },
      { label: "პროფესიული გადაწვის პრევენცია", href: "/page-service-details2" },
      { label: "ძილის ჰიგიენა", href: "/page-service-details2" },
      { label: "ემოციური რეგულაციის ტექნიკები", href: "/page-service-details2" },
    ],
  },
];

export function isCurrent(item, pathname) {
  return (
    pathname === item.href ||
    Boolean(item.section && pathname.startsWith(item.section))
  );
}
