import clsx from "clsx";

const Button = ({ children, variant, type, className, ...props }) => {
  const variantClassName = clsx(
    variant === "primary" &&
      "bg-[var(--color-button)] p-[var(--spacing-200)] text-[var(--spacing-200)] rounded-4xl border-black font-medium",
    variant === "button" &&
      "flex bg-[var(--color-button)] p-[10px] rounded-md border-black font-medium",
    variant === "primaryWhite" &&
      "flex bg-[#fff] rounded-4xl text-[var(--spacing-200)] p-[12px] text-black font-semibold border border-solid border-black",
    variant === "again" &&
      "flex bg-again rounded-md text-[var(--spacing-200)] p-[12px] text-black font-semibold border border-solid border-black",
    variant === "good" &&
      "flex bg-emerald-700 rounded-md text-[var(--spacing-200)] p-[12px] text-black font-semibold border border-solid border-black"
  );
  return (
    <button
      type={type}
      className={clsx("button", variantClassName, className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
