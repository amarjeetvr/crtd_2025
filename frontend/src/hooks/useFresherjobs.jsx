import axios from "axios";
import { useState,useEffect } from "react";
export default function useFresherjobs() {

const [freshersjoballdata,setFreshersjoballdata]=useState([]);
const [openings,setOpenings]=useState(0);
const [clientCompanies,setClientCompanies]=useState(0);

const fetchfresherjobs =async()=>{
    try {
        const response = await axios.get("/api/webUpdate/getall-freshersjobs");
        setFreshersjoballdata(response.data?.alldata);
        const jobs=response.data?.alldata;
        const totalopenings=jobs.reduce((sum,job)=> sum+job.openings,0);
        setOpenings(totalopenings);
        setClientCompanies(response.data.pagination?.totalclients);
      }
      catch (error) {
        console.log("error in fetching jobs records", error);
      }
}

useEffect(()=>{
    fetchfresherjobs();
},[])

return {freshersjoballdata,openings,clientCompanies,refresh:fetchfresherjobs};
}
