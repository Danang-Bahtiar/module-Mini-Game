/**
 * @property {() => void} onClick - The function to call when the button is clicked.
 * @property {string} label - The text to display on the button.
 * @property {React.ReactNode} [icon] - Optional icon to display on the button.
 * @property {"primary" | "danger" | "warning" | "secondary" | "info"} type - The type of button, which determines its style.
 */
type ButtonProp = {
  onClick: () => void;
  label: string;
  icon?: React.ReactNode;
  type: "primary" | "danger" | "warning" | "secondary" | "info";
};

export const Button = ({ icon, label, onClick, type }: ButtonProp) => {
  const typeClassMap: Record<ButtonProp["type"], string> = {
    primary: "mg-bg-blue-600 hover:mg-bg-blue-700 mg-text-white",
    danger: "mg-bg-red-600 hover:mg-bg-red-700 mg-text-white",
    warning: "mg-bg-yellow-500 hover:mg-bg-yellow-600 mg-text-black",
    secondary: "mg-bg-gray-300 hover:mg-bg-gray-400 mg-text-black",
    info: "mg-bg-cyan-600 hover:mg-bg-cyan-700 mg-text-white",
  };

  const handleOnClick = () => {
    onClick();
  };

  return (
    <div className="mg">
      <button
        onClick={handleOnClick}
        className={`mg-flex mg-flex-row mg-items-center mg-gap-2 mg-px-4 mg-py-2 mg-rounded-lg mg-border mg-border-gray-300 ${typeClassMap[type]}`}
      >
        {icon && <div className="mg-text-xl">{icon}</div>}
        <div className="mg-font-semibold mg-text-xl">{label}</div>
      </button>
    </div>
  );
};
