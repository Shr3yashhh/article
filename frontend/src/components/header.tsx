import { useAuth } from "@/hooks/use-auth";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Header = () => {
  const { user, isAuth, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky z-[100] top-0 w-full flex flex-wrap gap-2 items-center justify-between px-8 py-4 bg-white/30 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <Link to="/" className="text-2xl font-bold text-accent hover:opacity-80">
        MiniCMS Article
      </Link>

      <div className="flex flex-wrap items-center gap-2">
        {isAuth ? (
          <>
            {location.pathname !== "/create/article" && (
              <Link
                to="/create/article"
                className="border border-border px-4 py-2 rounded-full text-sm font-medium hover:bg-accent hover:text-white transition"
              >
                Create New Article
              </Link>
            )}
            <Link
              className="text-accent font-medium underline px-4 text-sm transition"
              to="/dashboard"
            >
              <span className="">{user?.name || "User"}</span>
            </Link>
            <button
              onClick={handleLogout}
              className="bg-accent text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-accent/90 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            {location.pathname !== "/login" && (
              <Link
                to="/login"
                className="border border-border px-4 py-2 rounded-full text-sm font-medium hover:bg-accent hover:text-white transition"
              >
                Login
              </Link>
            )}

            {location.pathname !== "/register" && (
              <Link
                to="/register"
                className="bg-accent text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-accent/90 transition"
              >
                Register
              </Link>
            )}
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
