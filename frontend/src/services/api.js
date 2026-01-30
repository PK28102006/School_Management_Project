import axios from "axios";

const API_BASE_URL = "/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  console.log(`Starting Request: ${config.method.toUpperCase()} ${config.url}`, config);
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Add a response interceptor to handle 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token invalid or expired
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/"; // Redirect to login selection
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post("/auth/login", credentials),
  register: (userData) => api.post("/auth/register", userData),
};

export const studentAPI = {
  getDashboard: () => api.get("/student/dashboard"),
  getCourses: () => api.get("/student/courses"),
  getAttendance: () => api.get("/student/attendance"),
  getAssignments: () => api.get("/student/assignments"),
  getAnnouncements: () => api.get("/student/announcements"),
  markAsRead: (id) => api.post("/student/announcements/read", { id }),
};

export const teacherAPI = {
  getDashboard: () => api.get("/teacher/dashboard"),
  getStudents: (classId) => api.get(`/teacher/students/${classId}`),
  markAttendance: (data) => api.post("/teacher/attendance", data),
  createAssignment: (data) => api.post("/teacher/assignments", data),
  getAssignments: () => api.get("/teacher/assignments"),
  getAssignedClasses: () => api.get("/teacher/classes"),
  getMessages: () => api.get("/teacher/messages"),
  markAsRead: (id) => api.post("/teacher/messages/read", { id }),
};

export const parentAPI = {
  getDashboard: () => api.get("/parent/dashboard"),
  getAttendance: () => api.get("/parent/attendance"),
  getFees: () => api.get("/parent/fees"),
  getMessages: () => api.get("/parent/messages"),
  markAsRead: (id) => api.post("/parent/messages/read", { id }),
};

export const adminAPI = {
  getDashboard: () => api.get("/admin/dashboard"),
  // Students
  getStudents: () => api.get("/admin/students"),
  registerStudent: (data) =>
    api.post("/admin/register", { ...data, role: "student" }),
  deleteStudent: (id) => api.delete(`/admin/students/${id}`),
  updateStudent: (id, data) => api.put(`/admin/students/${id}`, data),

  // Teachers
  getTeachers: () => api.get("/admin/teachers"),
  registerTeacher: (data) =>
    api.post("/admin/register", { ...data, role: "teacher" }),
  deleteTeacher: (id) => api.delete(`/admin/teachers/${id}`),
  updateTeacher: (id, data) => api.put(`/admin/teachers/${id}`, data),

  // Parents
  getParents: () => api.get("/admin/parents"),
  registerParent: (data) =>
    api.post("/admin/register", { ...data, role: "parent" }),
  deleteParent: (id) => api.delete(`/admin/parents/${id}`),
  updateParent: (id, data) => api.put(`/admin/parents/${id}`, data),
  // Classes
  getClasses: () => api.get("/admin/classes"),
  addClass: (data) => api.post("/admin/classes", data),
  deleteClass: (id) => api.delete(`/admin/classes/${id}`),
  // Subjects
  getSubjects: () => api.get("/admin/subjects"),
  addSubject: (data) => api.post("/admin/subjects", data),
  deleteSubject: (id) => api.delete(`/admin/subjects/${id}`),
  // Announcements
  getAnnouncements: () => api.get("/admin/announcements"),
  addAnnouncement: (data) => api.post("/admin/announcements", data),
  deleteAnnouncement: (id) => api.delete(`/admin/announcements/${id}`),
};

export default api;
