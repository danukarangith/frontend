import axios from "axios";
import { Task } from "../types/Task";

const API_URL = "http://localhost:4000/api/tasks";

export const getTasks = () => axios.get<Task[]>(API_URL);
export const addTask = (task: Task) => axios.post<Task>(API_URL, task);
export const updateTask = (id: number, task: Task) => axios.put<Task>(`${API_URL}/${id}`, task);
export const deleteTask = (id: number) => axios.delete(`${API_URL}/${id}`);
