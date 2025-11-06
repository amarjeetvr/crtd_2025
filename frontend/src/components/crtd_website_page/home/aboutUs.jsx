import React from 'react'
import maskImage from "../../../assets/Home/mask.png";
import people from "../../../assets/Home/people.svg"
import building from "../../../assets/Home/building.svg"
import security from "../../../assets/Home/security.svg"
import useFreshersPlaced from "../../../hooks/useFreshersPlaced";
import useTotalCollaborations from "../../../hooks/useTotalCollaborations";
const AboutUs = () => {
  const { freshersPlaced, loading } = useFreshersPlaced();
   const { totalCollaborations, loading: loadingCollabs } = useTotalCollaborations();

  return (
    <section className="px-4 md:px-8 py-6 md:py-10 bg-white text-center flex flex-col items-center" id="about">
      <div className='flex flex-col items-center w-full px-2'>
        <h2 className="text-[18px] md:text-4xl px-6 md:px-8 py-2.5 md:py-2 rounded-[2rem] md:font-semibold font-normal mb-4 bg-[#023D8D] text-white">Who we are</h2>
        <p className="font-poppins font-normal text-[24px] leading-[30px] tracking-[0%] text-left md:text-center mb-8 mx-auto max-w-[1200px] min-h-[144px]">
          <span className="block font-poppins font-normal text-[16px] md:text-2xl ">
            CRTD Technologies is a leading Human Resource and Recruitment company focused entirely
            on Fresher job placements. We collaborate with over {loading ? "Loading..." : `${totalCollaborations}`} global companies to provide
            direct, verified job opportunities to recent graduates. Our mission is simple - to bridge
            the gap between talented freshers and companies ready to hire.
          </span>
        </p>


        <div className='w-full max-w-6xl mb-6 md:mb-0 mx-auto'>
          <img
            src={maskImage}
            alt="mask"
            className="rounded-2xl w-full h-auto object-contain"
          />
        </div>
      </div>





      <div className="py-4 md:py-10 text-center w-full max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-4">

          {/* Freshers Placed */}
          <div className="flex items-center gap-3 lg:ml-10"> {/* Added lg:ml-6 to shift right on large screens */}
            <div  className="bg-blue-900 rounded-lg w-14 h-14 flex items-center justify-center"
              style={{
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)"
              }}>
              <img src={people} alt="people" className="w-12 h-12 object-contain stroke-[2]" />
            </div>
            <div className="text-left">
              <h3 className="text-xl md:text-2xl font-bold text-blue-900"> {loading ? "Loading..." : `${freshersPlaced}+`}</h3>
              <p className="font-poppins font-medium text-base md:text-lg text-[rgba(2,61,141,1)]">Freshers Placed</p>
            </div>
          </div>

          {/* Company Collaborations */}
          <div className="flex items-center gap-3">
            <div  className="bg-blue-900 rounded-lg w-14 h-14 flex items-center justify-center"
              style={{
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)"
              }}>
              <img src={building} alt="building" className="w-9 h-9 object-contain" />
            </div>
            <div className="text-left">
              <h3 className="text-xl md:text-2xl font-bold text-blue-900"> {loadingCollabs ? "Loading..." : `${totalCollaborations}+`}</h3>
              <p className="font-poppins font-medium text-base md:text-lg text-[rgba(2,61,141,1)]">Company Collaborations</p>
            </div>
          </div>

          {/* Verified Job Openings */}
          <div className="flex items-center gap-3 lg:mr-6"> {/* Added lg:mr-6 to balance right side */}
            <div
              className="bg-blue-900 rounded-lg w-14 h-14 flex items-center justify-center"
              style={{
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)"
              }}
            >
              <img src={security} alt="security" className="w-8 h-8 object-contain" />
            </div>
            <div className="text-left">
              <h3 className="text-xl md:text-2xl font-bold text-blue-900">100%</h3>
              <p className="font-poppins font-medium text-base md:text-lg text-[rgba(2,61,141,1)]">
                Verified Job Openings
              </p>


            </div>
          </div>

        </div>
      </div>

    </section>
  )
}

export default AboutUs