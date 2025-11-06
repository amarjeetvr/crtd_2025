import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Disable scrollToTop for student routes to prevent sidebar jumping
    const isStudentRoute = [
      '/dashboard',
      '/personal-details',
      '/educational-info',
      '/job-board',
      '/careerGuidance',
      '/accountsetting'
    ].includes(pathname);

    if (!isStudentRoute) {
      // Only scroll for non-student routes (landing pages)
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname]);

  return null;
};

export default ScrollToTop;
