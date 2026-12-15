import styles from "./Article.module.css";

// Small building blocks shared by the psychoeducation articles.

// Describes an image stored in public/images/psychoeducation/<folder>/.
export const imagesIn = (folder) => (file, width, height, alt) => ({
  src: `/images/psychoeducation/${folder}/${file}`,
  width,
  height,
  alt,
});

export const Picture = ({ image, eager, className }) => (
  <img
    {...image}
    className={className}
    loading={eager ? "eager" : "lazy"}
    decoding="async"
  />
);

export const ExternalLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children || href}
  </a>
);

export const FootnoteRef = ({ n }) => (
  <sup>
    <a
      className={styles.fnRef}
      href={`#footnote-${n}`}
      id={`footnote-ref-${n}`}
      aria-label={`სქოლიო ${n}`}
    >
      {n}
    </a>
  </sup>
);

export const Footnote = ({ n, children }) => (
  <li id={`footnote-${n}`}>
    <span className={styles.fnNum}>{n}</span>
    <span>{children}</span>
  </li>
);
