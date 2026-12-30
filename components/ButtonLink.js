import Link from "next/link";
import styles from "./Button.module.css";

export default function ButtonLink({ white, outline, primary, size, className, ...props }) {
  const classes = [styles.btn];
  if (white && outline) classes.push(styles.whiteOutline);
  else if (white) classes.push(styles.white);
  if (primary) classes.push(styles.primary);
  if (size === "lg") classes.push(styles.lg);
  if (className) classes.push(className);
  return <Link className={classes.join(" ")} {...props} />;
}
