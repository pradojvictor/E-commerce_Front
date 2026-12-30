import styles from "./Button.module.css";

export default function Button({ children, white, outline, primary, size, className, ...rest }) {
  const classes = [styles.btn];
  if (white && outline) classes.push(styles.whiteOutline);
  else if (white) classes.push(styles.white);
  if (primary) classes.push(styles.primary);
  if (size === "lg") classes.push(styles.lg);
  if (className) classes.push(className);
  return (
    <button className={classes.join(" ")} {...rest}>
      {children}
    </button>
  );
}
