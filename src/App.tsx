import { useState } from "react";
import LoginButton from "./LoginButton";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="m-2">
      <h1 className="text-[32px] font-bold font-serif my-5">
        Welcome to the website
      </h1>

      <LoginButton
        isLoggedIn={isLoggedIn}
        onClick={() => setIsLoggedIn(!isLoggedIn)}
      />
    </div>
  );
}

export default App