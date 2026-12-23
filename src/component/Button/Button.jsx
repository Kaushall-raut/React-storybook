import "./button.css"
export const Button = ({
  label,
  variant,
  size,
  disable = false,
}) => {
  return (
    <>
      <button
        className={`ui-button ui-button--${variant} ui-button--${size}`}
        disabled={disable}
        onClick={() => alert("Button component")}>
        {label}
      </button>
    </>
  );
};
