type Props = {
  isLoggedIn: boolean;
  onClick: () => void;
};

function LoginButton({ isLoggedIn, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="bg-gray-100 border border-gray-500 rounded-sm px-2 py-0.5 text-sm cursor-pointer"
    >
      {isLoggedIn ? "Logout" : "Login"}
    </button>
  );
}

export default LoginButton