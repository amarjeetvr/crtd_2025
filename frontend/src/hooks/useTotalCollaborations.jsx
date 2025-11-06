import { useState, useEffect } from "react";
import axios from "axios";

export default function useTotalCollaborations() {
  const [totalCollaborations, setTotalCollaborations] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recordExists, setRecordExists] = useState(false);

  //total collaborations
  const fetchCollaborations = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/webUpdate/get-all-collaborations");
      setTotalCollaborations(res.data.data.totalCollaborations);
      setRecordExists(true);
    } catch (err) {
      console.error("Error fetching collaborations:", err.response?.data?.message);
      setRecordExists(false);
    } finally {
      setLoading(false);
    }
  };

  //Create or update collaborations
  const saveCollaborations = async (newVal) => {
    try {
      setLoading(true);
      if (recordExists) {
        await axios.put("/api/webUpdate/update-collaboration", {
          totalCollaborations: Number(newVal),
        });
      } else {
        await axios.post("/api/webUpdate/create-collaboration", {
          totalCollaborations: Number(newVal),
        });
        setRecordExists(true);
      }
      setTotalCollaborations(newVal);
    } catch (err) {
      console.error("Error saving collaborations:", err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCollaborations();
  }, []);

  return {
    totalCollaborations,
    loading,
    refetch: fetchCollaborations,
    saveCollaborations,
  };
}
