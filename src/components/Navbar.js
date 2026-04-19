import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar bg-primary p-3">
      <h4 className="text-white">ORS System</h4>

      <button className="btn btn-light" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;