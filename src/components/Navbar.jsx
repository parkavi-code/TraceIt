import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/" className="logo">
        TraceIt
      </Link>
      <div className="nav-links">
        <a href="/">Discover</a>
        <a href="/report">Report Item</a>
        <a href="/my-reports">My Reports</a>
        <button>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;