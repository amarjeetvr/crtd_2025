import { useState, useEffect } from "react";
import axios from "axios";

export default function usejobboard(userId) {
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchApplicantResults = async () => {
    try {
      setLoading(true);

     
      const { data } =  await axios.get('/api/jobs/applications');

      const myApplications = data?.data?.filter(app =>
  String(app.user?._id) === String(userId)
);

    
      const resultsMap = {};
      myApplications.forEach(app => {
        if(app.job.jobStatus === "Active"){
        resultsMap[app.job._id] = app.adminStatusChanges|| "Apply Now"; }
      });

      setResults(resultsMap);
      return resultsMap;
    } catch (error) {
      console.error("Error fetching applicant results", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if(userId) fetchApplicantResults();
  }, [userId]);

  return { results, loading, refresh: fetchApplicantResults };
}
