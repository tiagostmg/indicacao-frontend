interface ButtonProps {
  text: string;
  type?: "submit" | "reset" | "button";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export function Button({ text, type = "submit", onClick }: ButtonProps) {
  return (
    <button
      className="border rounded-2xl border-gray-300 w-50 shadow-sm p-3 mt-5 bg-gray-50 hover:bg-gray-100 transition-colors duration-200 cursor-pointer"
      onClick={onClick}
      type={type}
    >
      {text}
    </button>
  );
}
