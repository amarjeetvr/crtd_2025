import axiosInstance from '../../config/axiosConfig';

export default axiosInstance;
// Get applicants for a job (admin)
export const getApplicantsForJob = async (jobId) => {
  return axiosInstance.get(`/api/jobs/${jobId}/applicants`);
};

// Get detailed applicant info
export const getApplicantDetails = async (jobId, applicationId) => {
  return axiosInstance.get(`/api/jobs/${jobId}/applications/${applicationId}`);
};

// Update application status
export const updateApplicationStatus = async (jobId, applicationId, status) => {
  return axiosInstance.put(`/api/jobs/${jobId}/applications/${applicationId}`, { applicationStatus: status });
};

// Get interview statistics with comparison
export const getInterviewStats = async () => {
  try {
    // First try to get stats from backend
    const response = await axiosInstance.get('/api/jobs/interview-stats');
    return response;
  } catch (err) {
    // If backend endpoint doesn't exist, get all applications and calculate in frontend

    const response = await axiosInstance.get('/api/jobs/applicationsAdmin');

    if (response.data.success) {
      const applications = response.data.data;
      
      // Get current date components
      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();
      
      // Filter current and last month's applications
      const currentMonthApps = applications.filter(app => {
        const appDate = new Date(app.appliedDate);
        return appDate.getMonth() === currentMonth && 
               appDate.getFullYear() === currentYear;
      });
      
      const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
      const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
      const lastMonthApps = applications.filter(app => {
        const appDate = new Date(app.appliedDate);
        return appDate.getMonth() === lastMonth && 
               appDate.getFullYear() === lastMonthYear;
      });
      
      // Calculate current month stats
      const totalInterviewsPending = currentMonthApps.filter(
        app => app.applicationStatus === "Applied"
      ).length;
      
      const totalInterviewsCompleted = currentMonthApps.filter(
        app => app.applicationStatus === "Rejected"
      ).length;
      
      // Calculate last month stats
      const lastMonthPending = lastMonthApps.filter(
        app => app.applicationStatus === "Applied"
      ).length;
      
      const lastMonthCompleted = lastMonthApps.filter(
        app => app.applicationStatus === "Rejected"
      ).length;
      
      // Calculate percentage changes
      const completedPercentChange = lastMonthCompleted === 0 
        ? totalInterviewsCompleted > 0 ? 100 : 0
        : Math.round(((totalInterviewsCompleted - lastMonthCompleted) / lastMonthCompleted) * 100);
      
      const pendingPercentChange = lastMonthPending === 0
        ? totalInterviewsPending > 0 ? 100 : 0
        : Math.round(((totalInterviewsPending - lastMonthPending) / lastMonthPending) * 100);
      
      const totalPending = applications.reduce(  (sum, app) => sum + (app.adminStatusChanges === "Pending" ? 1 : 0),  0);  
      const totalCompleted = applications.reduce(  (sum, app) => sum + (app.adminStatusChanges === "Selected" ? 1 : 0),  0);

      // Return in same format as backend would
      return {
        data: {
          success: true,
          data: {
            totalInterviewsCompleted: totalCompleted,
            totalInterviewsPending: totalPending,
            completedPercentChange,
            pendingPercentChange,
            isCompletedIncreased: completedPercentChange > 0,
            isPendingIncreased: pendingPercentChange > 0
          }
        }
      };
    }
    throw err;
  }
};