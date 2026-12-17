import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { isCurrent, menuItems } from "./menuItems";
import styles from "./MobileMenu.module.css";

// From this width the desktop menu is shown and the drawer is not needed.
const DESKTOP_QUERY = "(min-width: 992px)";

// Several placeholder links still share one address. A link is only marked
// as the current page when its address belongs to that link alone.
const linkCount = {};
menuItems.forEach((item) =>
  (item.children || []).forEach((child) => {
    linkCount[child.href] = (linkCount[child.href] || 0) + 1;
  })
);
const isCurrentLink = (child, pathname) =>
  child.href === pathname && linkCount[child.href] === 1;

const isCurrentGroup = (item, pathname) =>
  isCurrent(item, pathname) ||
  item.children.some((child) => isCurrentLink(child, pathname));

function groupOfCurrentPage(pathname) {
  const group = menuItems.find(
    (item) => item.children && isCurrentGroup(item, pathname)
  );
  return group ? group.label : null;
}

export default function MobileMenu({ isOpen, onClose }) {
  const { pathname } = useRouter();
  const [openGroup, setOpenGroup] = useState(() =>
    groupOfCurrentPage(pathname)
  );
  const panelRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return undefined;

    // Focus moves into the drawer while it is open and returns to the
    // button that opened it afterwards. It goes to the drawer itself, not to
    // a button, so no focus ring appears until someone presses Tab.
    const opener = document.activeElement;
    const panel = panelRef.current;
    setOpenGroup(groupOfCurrentPage(pathname));
    panel.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;

      // Keep Tab inside the drawer.
      const focusable = Array.from(
        panel.querySelectorAll("a[href], button")
      ).filter((element) => !element.closest('[data-collapsed="true"]'));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const from = document.activeElement;
      if (event.shiftKey && (from === first || from === panel)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && from === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    // Turning a tablet or widening the window brings the desktop menu back.
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onWiden = (event) => {
      if (event.matches) onCloseRef.current();
    };
    desktop.addEventListener("change", onWiden);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onWiden);
      if (opener && opener.focus) opener.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <div className={`${styles.root} ${isOpen ? styles.rootOpen : ""}`}>
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />

      <div
        id="mobile-menu"
        ref={panelRef}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label="მენიუ"
        tabIndex={-1}
      >
        <div className={styles.top}>
          <Link
            href="/"
            className={styles.logo}
            aria-label="მთავარი გვერდი"
            onClick={onClose}
          >
            <img
              src="/images/site_logo/esgovlogo-mark.png"
              alt=""
              width="44"
              height="44"
            />
          </Link>
          <button
            type="button"
            className={styles.close}
            aria-label="მენიუს დახურვა"
            onClick={onClose}
          />
        </div>

        <nav className={styles.nav} aria-label="მთავარი ნავიგაცია">
          <ul className={styles.list}>
            {menuItems.map((item, index) => {
              if (!item.children) {
                const current = isCurrent(item, pathname);
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={`${styles.row} ${
                        current ? styles.rowActive : ""
                      }`}
                      aria-current={current ? "page" : undefined}
                      onClick={onClose}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              const open = openGroup === item.label;
              const groupId = `mobile-menu-group-${index}`;
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    className={`${styles.row} ${
                      isCurrentGroup(item, pathname) ? styles.rowActive : ""
                    }`}
                    aria-expanded={open}
                    aria-controls={groupId}
                    onClick={() => setOpenGroup(open ? null : item.label)}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`${styles.chevron} ${
                        open ? styles.chevronOpen : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={groupId}
                    className={`${styles.group} ${
                      open ? styles.groupOpen : ""
                    }`}
                    data-collapsed={!open}
                  >
                    <div className={styles.groupInner}>
                      <ul className={styles.subList}>
                        {item.children.map((child) => {
                          const current = isCurrentLink(child, pathname);
                          return (
                            <li key={child.label}>
                              <Link
                                href={child.href}
                                className={`${styles.subLink} ${
                                  current ? styles.subLinkCurrent : ""
                                }`}
                                aria-current={current ? "page" : undefined}
                                onClick={onClose}
                              >
                                {child.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
