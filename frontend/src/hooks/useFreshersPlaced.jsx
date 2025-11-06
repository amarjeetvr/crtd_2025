import { useState, useEffect } from "react";
import axios from "axios";

export default function useFreshersPlaced() {
  const [freshersPlaced, setFreshersPlaced] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchFreshersPlaced = async () => {
    try {
      const res = await axios.get("/api/webUpdate/get-freshers-placed");
      setFreshersPlaced(res.data.data.freshersPlaced);
    } catch (error) {
      console.error("Error fetching freshers placed:", error);
      setFreshersPlaced(0); // fallback if API fails
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFreshersPlaced();
  }, []);

  return { freshersPlaced, loading, refetch: fetchFreshersPlaced };
}
