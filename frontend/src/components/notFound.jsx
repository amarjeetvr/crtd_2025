import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./navbar";
import Footer from "./crtd_website_page/footer";

const PageNotFound = () => (
  <>
    <Navbar />
    <main
      className="min-h-screen flex flex-col justify-center items-center text-center p-4 bg-gradient-to-b from-gray-100 to-white"
      aria-label="404 Page Not Found"
    >
    

      {/* Main Text */}
      <h1
        className="text-6xl sm:text-7xl font-extrabold text-gray-800 mt-2"
        tabIndex={0}
      >
        404
      </h1>
      <p className="text-lg sm:text-2xl text-gray-600 mt-2" tabIndex={0}>
        Oops! The page you’re looking for doesn’t exist.
      </p>

      {/* Subtext */}
      <p
        className="text-gray-500 mt-1 text-sm sm:text-base max-w-xs sm:max-w-lg"
        tabIndex={0}
      >
        It might have been moved, deleted, or is temporarily unavailable.
        Let’s get you back to a safe place.
      </p>

      {/* Button */}
      <Link
        to="/"
        aria-label="Back to Home"
        className="mt-6 inline-block rounded-full bg-blue-600 text-white text-base font-semibold px-8 py-3 shadow-md hover:bg-blue-700 hover:scale-105 focus:scale-105 focus:ring-4 focus:ring-blue-300 focus:outline-none transform transition duration-300"
      >
        Back to Home
      </Link>
    </main>
    <Footer />
  </>
);

export default PageNotFound;