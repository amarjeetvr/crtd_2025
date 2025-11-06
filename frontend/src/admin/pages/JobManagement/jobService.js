import axiosInstance from '../../../config/axiosConfig';

export const jobService = {
  // Create a new job
  createJob: async (jobData) => {
    try {
      const response = await axiosInstance.post('/api/jobmanagement/createJob', jobData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create job');
    }
  },

  // Get all jobs with pagination and filters
  getAllJobs: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/api/jobmanagement/getAllJobs', { params });
      return response.data;
    } catch (error) {
      // If server responded with an error payload, return it so frontend can handle messages like 'No jobs found for the given criteria.'
      if (error.response && error.response.data) {
        return error.response.data;
      }
      throw new Error(error.response?.data?.message || 'Failed to fetch jobs');
    }
  },

  // Get job details by ID
  getJobDetail: async (jobId) => {
    try {
      const response = await axiosInstance.get(`/api/jobmanagement/getJobDetail/${jobId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch job details');
    }
  },

  // Update job details
  updateJob: async (jobId, jobData) => {
    try {
      const response = await axiosInstance.put(`/api/jobmanagement/updateJobDetails/${jobId}`, jobData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update job');
    }
  },

  // Delete job (soft delete)
  deleteJob: async (jobId) => {
    try {
      const response = await axiosInstance.delete(`/api/jobmanagement/deleteJob/${jobId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to delete job');
    }
  },
};

export default jobService;