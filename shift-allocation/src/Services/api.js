import axios from "axios";

const API = "http://localhost:8080/api";

export default {
  getEmployees: () => axios.get(`${API}/employees`).then(res => res.data),
  getShifts: () => axios.get(`${API}/shifts`).then(res => res.data),
  submitAllocation: (data) => axios.post(`${API}/allocate`, data),
  addEmployee: (data) => axios.post(`${API}/employees`, data).then(res => res.data),
};
