import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
      <h1 className="text-7xl font-bold text-indigo-600">404</h1>

      <h2 className="text-2xl font-semibold mt-4">Page not found</h2>

      <p className="text-slate-500 mt-2">
        The page you requested does not exist.
      </p>

      <Link to="/" className="primary-button mt-6">
        Go to home
      </Link>
    </div>
  );
};

export default NotFound;
