import Link from "next/link";
import { useRouter } from "next/router";
import { isCurrent, menuItems } from "./menuItems";

export default function Menu() {
  const { pathname } = useRouter();

  return (
    <ul className="navigation">
      {menuItems.map((item) => {
        const classes = [
          item.children && "dropdown",
          isCurrent(item, pathname) && "current",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <li key={item.label} className={classes || undefined}>
            <Link href={item.href}>{item.label}</Link>
            {item.children && (
              <ul>
                {item.children.map((child) => (
                  <li key={child.label}>
                    <Link href={child.href}>{child.label}</Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}
