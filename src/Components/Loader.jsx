const Loader = () => {
  return <div className="flex flex-col items-center justify-center min-h- w-full">
    <div className="relative w-16 h-16">
      <div className="absolute inset-0 border-4 border-white rounded-full"></div>
      <div className="absolute inset-0 border-4 border-t-green-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
    </div>
    <p className="mt-4 text-gray-500 font-medium animate-pulse tracking-wide">
      Loading...
    </p>
  </div>;
};

export default Loader;
