import axiosInstance from '../config/axiosConfig';

export const userManagementAPI = {
  // all users
  getAllUsers: () => axiosInstance.get('/api/users/all-users'),

  // registered users
  getRegisteredUsers: () => axiosInstance.get('/api/users/registered-users'),

  // non-registered users
  getNonRegisteredUsers: () => axiosInstance.get('/api/users/non-registered-users'),

  // expired users
  getExpiredUsers: () => axiosInstance.get('/api/users/expired-users'),

  // users by state
  getUsersByState: () => axiosInstance.get('/api/users/users-by-state'),

  // users by college-state
  getUsersByCollegeState: () => axiosInstance.get('/api/users/users-by-college-state'),

  //for stat inc. or dec. icon
  getStatsWithComparison: () => axiosInstance.get("/api/dashboard/stats-with-comparison"),

  //for today's stats on dashboard
  getdayStats: () => axiosInstance.get("/api/dashboard/today"),

  // for daily registered(Active) users chart
  getDailyRegisteredUsers: () => axiosInstance.get('/api/users/daily-registered-users'),

   //Added delete user function
  deleteUser: (userId) => axiosInstance.delete(`/api/users/delete-user/${userId}`),

  // Get user feedback
  getUserFeedback: (userId) => axiosInstance.get(`/api/users/get-user-feedback/${userId}`),

  // Add user feedback
  addUserFeedback: (userId, feedback) => axiosInstance.post(`/api/users/add-user-feedback/${userId}`, { userFeedback: feedback }),

  // Get user resume
  getUserResume: (userId) => axiosInstance.get(`/api/users/get-user-resume/${userId}`),

  // Get user personal details (Student model)
  getUserPersonalDetails: (userId) => axiosInstance.get(`/api/personalDetails/getStudentProfileById/${userId}`),

  // Get complete user profile (aggregated data)
  getCompleteUserProfile: (userId) => axiosInstance.get(`/api/users/get-complete-profile/${userId}`),

};
