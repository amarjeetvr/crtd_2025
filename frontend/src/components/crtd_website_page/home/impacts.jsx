import React from 'react'
import useFreshersPlaced from "../../../hooks/useFreshersPlaced";
import useTotalCollaborations from "../../../hooks/useTotalCollaborations";
const Impacts = () => {
    const { freshersPlaced, loading } = useFreshersPlaced();
    const {totalCollaborations, loading: loadingCollabs} = useTotalCollaborations();

    return (
        <section className="py-12 pt-6 text-center">
            <h2 className="text-[#023D8D] md:text-[36px] md:font-semibold text-[24px]  my-3">Our Impact So Far</h2>
            <div className="flex justify-center items-center">
                <p className="mb-10 md:w-[656px] md:h-[60px] w-[320px] h-[72px] md:text-2xl text-[#363636] my-6 md:font-medium font-normal text-center">
                    We’re proud of the difference we’ve made in the lives
                    of freshers and the value we’ve added to businesses.
                </p>
            </div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-14 md:px-20 mt-16 justify-items-center md:justify-between ">
    {/* 1st Box */}
    <div
        className="bg-white w-[343px] h-[210px] p-4 md:p-8 !text-[#023D8D] shadow-2xl rounded-[20px] text-left text-2xl md:text-4xl font-bold border-l-[16px] md:border-l-[2rem] border-blue-900 flex flex-col justify-center break-words"
        style={{ boxShadow: '0 0 20px rgba(128, 128, 128, 0.3)' }}
    >
        <h3 className="font-bold font-poppins" style={{ fontWeight: 700, fontSize: '36px', fontFamily: 'Poppins, sans-serif' }}>
            {loading ? "Loading..." : `${freshersPlaced}+`}
        </h3>
        <p className="font-poppins" style={{ fontWeight: 400, fontSize: '30px', fontFamily: 'Poppins, sans-serif', color: '#023D8D', marginTop: '8px' }}>
            Candidates placed
        </p>
    </div>

    {/* 2nd Box */}
    <div
        className="bg-white w-[343px] h-[210px] p-4 md:p-8 !text-[#023D8D] shadow-2xl rounded-[20px] text-left text-2xl md:text-4xl font-bold border-l-[16px] md:border-l-[2rem] border-blue-900 flex flex-col justify-center break-words"
        style={{ boxShadow: '0 0 20px rgba(128, 128, 128, 0.3)' }}
    >
        <h3 className="font-bold font-poppins" style={{ fontWeight: 700, fontSize: '36px', fontFamily: 'Poppins, sans-serif' }}>
            {loadingCollabs ? "Loading..." : `${totalCollaborations}+`}
        </h3>
        <p className="font-poppins" style={{ fontWeight: 400, fontSize: '30px', fontFamily: 'Poppins, sans-serif', color: '#023D8D', marginTop: '8px' }}>
            Hiring Companies
        </p>
    </div>

    {/* 3rd Box */}
    <div
        className="bg-white w-[343px] h-[210px] p-4 md:p-8 !text-[#023D8D] shadow-2xl rounded-[20px] text-left text-2xl md:text-4xl font-bold border-l-[16px] md:border-l-[2rem] border-blue-900 flex flex-col justify-center break-words"
        style={{ boxShadow: '0 0 20px rgba(128, 128, 128, 0.3)' }}
    >
        <h3 className="font-bold font-poppins" style={{ fontWeight: 700, fontSize: '36px', fontFamily: 'Poppins, sans-serif' }}>
            100%
        </h3>
        <p className="font-poppins" style={{ fontWeight: 400, fontSize: '30px', fontFamily: 'Poppins, sans-serif', color: '#023D8D', marginTop: '8px' }}>
            Fresher-Specific Openings
        </p>
    </div>
</div>

        </section>
    )
}

export default Impacts