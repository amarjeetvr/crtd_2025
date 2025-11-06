import Revenue from "./Revenue";
import StateRevenueTable from "./StateRevenueTable";
import YearCard from "./YearCard";
import StatewiseRevenueRankings from "./StateWiseRevenueRanking";
import Footer from "./Footer";
import axiosInstance from "../../../config/axiosConfig";
import { useState } from "react";
import { useEffect } from "react";
import {toast} from "react-toastify";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Analytics = () => {

      const [transactionsData, setTransactionsData] = useState([]);
      useEffect(() => {
    axiosInstance.get("/api/payment/all")
      .then(res => {
        const txs = res.data.map(tx => ({
          ...tx,
          id: tx.razorpay_payment_id,
          regDate: tx.createdAt.split("T")[0] + " " + tx.createdAt.split("T")[1].split(".")[0],
          endDate: tx.endDate.split("T")[0] + " " + tx.endDate.split("T")[1].split(".")[0],
          status: (tx.status === "Paid") ? "Completed" : tx.status,
          amount: "₹" + (tx.amount),
        }));
        // console.log(txs);
        setTransactionsData(txs);
      })
      .catch(err => {
        console.error("Error fetching /all:", err);
      });
        }, []);

    return (
          <div className="bg-white pt-10"> {/* Optional: A light background for the page */}
            {/* This container centers everything and adds consistent spacing */}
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
            <div className="max-w-7xl  md:px-6 lg:px-8 space-y-10">
                <Revenue transactions={transactionsData} />
                <div>
                <YearCard className="mb-20"/>
                </div>
                <StatewiseRevenueRankings transactions={transactionsData} />
                <StateRevenueTable transactions={transactionsData} />
                {/* <Footer /> */}
            </div>
            <p className="border-t border-gray-200 text-center text-gray-400 text-base font-normal p-[26px] font-poppins mt-6">
              © 2025 CRTD Technologies. All rights reserved.
             </p>
        </div>
    )
}

export default Analytics;