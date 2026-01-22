import { useContext } from "react";
import { ProductContext } from "@/Context/ProductContext";

const ScrollToTop = () => {
  const { showScrollTop, scrollToTop } = useContext(ProductContext);

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-8 right-8 z-50 p-4 bg-white text-green-600 rounded-full shadow-2xl border-2 border-green-100 transition-all duration-500 transform cursor-pointer
        ${showScrollTop ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-50 pointer-events-none"}
        hover:bg-green-50 active:scale-95 animate-pulse group
      `}
    >
        {/* Arrow Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-7 transition-transform group-hover:-translate-y-1"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={3}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  );
};

export default ScrollToTop;