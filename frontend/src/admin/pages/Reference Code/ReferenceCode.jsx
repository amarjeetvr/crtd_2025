import React, { useState } from 'react'
import ReferenceCodeTable from './components/ReferenceCodeTable'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function ReferenceCode() {
  const [totalReference, settotalReference] = useState()
  const [totalAccountCreate, settotalAccountCreate] = useState()
  const [pendingAccountCreate, setpendingAccountCreate] = useState()



  return (

    <div className='flex flex-col justify-baseline align-middle bg-white w-full relative'>
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        style={{ zIndex: 9999 }}
      />
      <div className=' p-6'>
        <div className='w-full h-[275px] rounded-2xl bg-white shadow-[0px_2px_10.2px_-1px_rgba(0,0,0,0.25)] flex-col  justify-between '>

          <div className='flex px-5 pt-5 gap-2'>
            <div className='pt-2'>
              <div className='bg-[#0035FF] h-[43px] w-[46px] flex justify-center items-center rounded-[10px] relative shadow-[-3px_6px_6px_0px_rgba(0,_0,_0,_0.1)]'>
                <svg xmlns="http://www.w3.org/2000/svg" width="29" height="29" viewBox="0 0 29 29" fill="none">
                  <path d="M22.9596 4.83854H20.543V3.63021C20.543 3.30974 20.4157 3.00239 20.1891 2.77579C19.9625 2.54918 19.6551 2.42188 19.3346 2.42188C19.0142 2.42188 18.7068 2.54918 18.4802 2.77579C18.2536 3.00239 18.1263 3.30974 18.1263 3.63021V4.83854H10.8763V3.63021C10.8763 3.30974 10.749 3.00239 10.5224 2.77579C10.2958 2.54918 9.98844 2.42188 9.66797 2.42188C9.3475 2.42188 9.04015 2.54918 8.81355 2.77579C8.58694 3.00239 8.45963 3.30974 8.45963 3.63021V4.83854H6.04297C5.08156 4.83854 4.15953 5.22046 3.47971 5.90028C2.79989 6.5801 2.41797 7.50213 2.41797 8.46354V22.9635C2.41797 23.9249 2.79989 24.847 3.47971 25.5268C4.15953 26.2066 5.08156 26.5885 6.04297 26.5885H22.9596C23.921 26.5885 24.8431 26.2066 25.5229 25.5268C26.2027 24.847 26.5846 23.9249 26.5846 22.9635V8.46354C26.5846 7.50213 26.2027 6.5801 25.5229 5.90028C24.8431 5.22046 23.921 4.83854 22.9596 4.83854ZM24.168 22.9635C24.168 23.284 24.0407 23.5914 23.8141 23.818C23.5875 24.0446 23.2801 24.1719 22.9596 24.1719H6.04297C5.7225 24.1719 5.41515 24.0446 5.18855 23.818C4.96194 23.5914 4.83464 23.284 4.83464 22.9635V14.5052H24.168V22.9635ZM24.168 12.0885H4.83464V8.46354C4.83464 8.14307 4.96194 7.83573 5.18855 7.60912C5.41515 7.38251 5.7225 7.25521 6.04297 7.25521H8.45963V8.46354C8.45963 8.78401 8.58694 9.09136 8.81355 9.31796C9.04015 9.54457 9.3475 9.67187 9.66797 9.67187C9.98844 9.67187 10.2958 9.54457 10.5224 9.31796C10.749 9.09136 10.8763 8.78401 10.8763 8.46354V7.25521H18.1263V8.46354C18.1263 8.78401 18.2536 9.09136 18.4802 9.31796C18.7068 9.54457 19.0142 9.67187 19.3346 9.67187C19.6551 9.67187 19.9625 9.54457 20.1891 9.31796C20.4157 9.09136 20.543 8.78401 20.543 8.46354V7.25521H22.9596C23.2801 7.25521 23.5875 7.38251 23.8141 7.60912C24.0407 7.83573 24.168 8.14307 24.168 8.46354V12.0885Z" fill="white" />
                </svg>
                <div className='bg-white opacity-30 w-5 h-5 rounded-full absolute top-0 right-0'></div>
              </div>
            </div>

            <div>
              <p className='font-bold text-[20px]'>Reference Code Status</p>
              <p className='text-[#918E8E] font-normal text-[15px]'>Real Time Activity Summary</p>
            </div>
          </div>
          {/* starting head */}
          <div className='px-5 py-6 flex gap-14'>

            <div className='flex-1 max-w-xs h-auto bg-[#DCFFF9] shadow-[2px_8px_5px_-2px_rgba(0,_0,_0,_0.1)] rounded-2xl'>
              <div className='flex justify-between items-start px-4 pt-4'>
                <div>
                  <p className='text-[#626262] text-[16px] font-bold w-[80%]'>Pending Account Create </p>
                </div>

                <div className='bg-[#1ECEB0] h-[41px] w-[40px]  flex justify-center items-center rounded-[10px] relative shadow-[-3px_6px_6px_0px_rgba(0,_0,_0,_0.1)]'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M18 15H16V17H18M18 11H16V13H18M20 19H12V17H14V15H12V13H14V11H12V9H20M10 7H8V5H10M10 11H8V9H10M10 15H8V13H10M10 19H8V17H10M6 7H4V5H6M6 11H4V9H6M6 15H4V13H6M6 19H4V17H6M12 7V3H2V21H22V7H12Z" fill="white" />
                  </svg>
                  <div className='bg-white opacity-30 w-5 h-5 rounded-full absolute top-0 right-0'></div>
                </div>
              </div>
              <div className='px-4'>
                <h1 className='text-[30px] font-black'>{pendingAccountCreate}</h1>
              </div>
              <hr class="border-[0.5px] border-[#00B79870] opacity-44" />
              <div className='h-8 flex justify-between items-center px-4  rounded-b-2xl'>

              </div>
            </div>
          </div>
        </div>
        <ReferenceCodeTable totalReference={settotalReference} totalAccountCreate={settotalAccountCreate} pendingAccountCreate={setpendingAccountCreate} />
      </div>

      <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26px] font-poppins">
        © 2025 CRTD Technologies. All rights reserved.
      </p>
    </div>
  )
}

export default ReferenceCode;
