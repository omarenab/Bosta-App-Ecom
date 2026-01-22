const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center px-4">
      <h1 className="text-5xl sm:text-6xl font-bold text-red-500 mb-4">404</h1>
      <p className="text-lg sm:text-xl text-gray-700 mb-6">
        Oops! Page not found.
      </p>
      <a
        href="/"
        className="px-4 sm:px-6 py-2 sm:py-3 bg-green-700 text-white font-bold rounded-lg hover:bg-green-800 transition"
      >
        Go to Home
      </a>
    </div>
  );
};
export default NotFound