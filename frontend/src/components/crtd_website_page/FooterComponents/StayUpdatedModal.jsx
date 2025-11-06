import { X, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";

// just added these
import Navbar from "../../navbar";
import Footer from "../footer";

export default function StayUpdatedPage() {
  const navigate = useNavigate();

  const handleClose = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar />

      <main className="flex-grow flex items-center justify-center px-4 py-15">
        <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl p-9 flex flex-col items-center text-center animate-fadeIn">
          <button
            onClick={handleClose}
            className="absolute top-7 right-7 text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>

          <div className="w-16 h-16 flex items-center justify-center bg-blue-100 rounded-full mb-7">
            <Bell className="w-8 h-8 text-blue-600" />
          </div>

          <h2 className="text-black text-xl font-bold mb-3">Connect with us!</h2>

          <p className="text-gray-600 mb-6 text-sm">
            Get instant alerts on Whatsapp, email, or call, when job matching your profile opens up.
          </p>

          <button
            onClick={() => window.open("https://forms.gle/9pFscwq4AsX3Swoc7", "_blank")}
            className="bg-blue-600 text-white w-full py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Update Your Details
          </button>
          <p className="text-gray-500 text-xs mt-7">
            We'll contact you when suitable opportunities arise.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
