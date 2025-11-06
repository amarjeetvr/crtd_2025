import React from 'react';
import { useNavigate } from 'react-router-dom';
import useFreshersPlaced from "../../../hooks/useFreshersPlaced";
import useTotalCollaborations from "../../../hooks/useTotalCollaborations";

const EmpoweringFreshers = () => {
    const navigate = useNavigate();
    const { freshersPlaced, loading } = useFreshersPlaced();
    const { totalCollaborations, loading: loadingCollabs } = useTotalCollaborations();

    return (
        <section className="relative w-full h-[55vh] lg:h-[90vh] bg-black overflow-hidden flex items-center justify-center">
            {/* Background Image */}
            <img
                src="officeDiscussion.jpg"
                alt="Office Discussion"
                className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black opacity-70" />

            {/* Centered Content */}
            <div className="relative z-10 flex flex-col items-center justify-center w-full px-4">
                <h1 className="
            font-bold text-white text-center
            text-[30px] md:text-7xl leading-tight md:leading-[86px]
            mb-4 md:mb-8
            "
                    style={{ letterSpacing: "-2px" }}
                >
                    Empowering Freshers.<br />
                    Connecting Futures.
                </h1>
                <p className="
            text-white text-[16px] md:text-xl text-center
            font-normal
            mb-8 md:mb-10
            px-4
            max-w-[758px]
        ">
                    {/* Join {loading ? "Loading..." : `${freshersPlaced}+`} jobseekers. Register now for exclusive access to job opportunities across {loadingCollabs ? "Loading..." : `${totalCollaborations}+`} global companies. */}
                    Join {`${freshersPlaced}+`} jobseekers. Register now for exclusive access to job opportunities across {loadingCollabs ? "Loading..." : `${totalCollaborations}+`} global companies.
                </p>

                <button
                    className="
                        text-white font-bold text-[16px] md:text-xl
                        px-10 py-3 rounded
                        shadow
                        transition
                        focus:outline-none focus:ring-2 focus:ring-offset-2
                        focus:ring-[#009DDC]
                        cursor-pointer
                    "
                    style={{ minWidth: 180, background: "linear-gradient(to bottom right, #023D8D 18%, #009DDC 100%)" }}
                    onClick={() => navigate('/fresherJobs')}
                >
                    Explore Jobs
                </button>
            </div>



        </section>

    );
};

export default EmpoweringFreshers;