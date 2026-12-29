import axios from "axios";
import type { Dept, DeptInput } from "../types/Dept";

const api = axios.create({
  baseURL: "/api", headers: {"Content-Type": "application/json"} });

export const deptApi = {
  getList: () => api.get<Dept[]>("/dept"),
  insert: (data: DeptInput) => api.post<string>("/dept/write", data),
  getDetail: (deptno: number) => api.get<Dept>(`/dept/${deptno}`),
  update: (deptno: number, data: Dept) => api.put<string>(`/dept/${deptno}`, data),
  delete: (deptno: number) => api.delete<string>(`/dept/${deptno}`),
};
