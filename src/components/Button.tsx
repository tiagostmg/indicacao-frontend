interface ButtonProps {
  text: string;
  type?: "submit" | "reset" | "button";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export function Button({ text, type = "submit", onClick }: ButtonProps) {
  return (
    <button
      className="border rounded-2xl w-50 shadow-sm p-3 mt-6 
                 bg-gray-50 hover:bg-gray-100 
                 dark:bg-gray-700 dark:hover:bg-gray-600 
                 dark:border-gray-600 dark:text-gray-200 
                 transition-colors duration-200 cursor-pointer"
      onClick={onClick}
      type={type}
    >
      {text}
    </button>
  );
}
