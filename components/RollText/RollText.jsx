import styles from "./RollText.module.css";

// Wrap link/button text; when an ancestor with `.rollHost` semantics is
// hovered, the label rolls up and an identical copy rolls in.
export const RollText = ({ children }) => (
  <span className={styles.roll}>
    <span className={styles.top}>{children}</span>
    <span className={styles.bottom} aria-hidden="true">
      {children}
    </span>
  </span>
);
