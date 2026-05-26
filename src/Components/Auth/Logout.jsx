import { useNavigate } from "react-router-dom";

import {
  LogOut,
} from "lucide-react";

function Logout() {

  const navigate = useNavigate();

  const handleLogout = () => {

    /* REMOVE CURRENT USER */

    localStorage.removeItem(
      "currentUser"
    );

    /* REDIRECT TO LOGIN */

    navigate("/");

  };

  return (

    <button
      onClick={handleLogout}
      className="px-6 py-4 hover:bg-blue-800 flex items-center gap-3 text-left w-full"
    >

      <LogOut size={20} />

      Logout

    </button>

  );
}

export default Logout;