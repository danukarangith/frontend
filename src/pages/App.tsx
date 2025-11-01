import React, { useEffect, useState } from "react";
import { getTasks, addTask, updateTask, deleteTask } from "../api/tasks";
import { Task } from "../types/Task";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  const handleAdd = async (task: Task) => {
    if (editingTask) {
      await updateTask(editingTask.id!, task);
      setEditingTask(null);
    } else {
      await addTask(task);
    }
    loadTasks();
  };

  const handleDelete = async (id: number) => {
    await deleteTask(id);
    loadTasks();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Task Manager</h1>
      <TaskForm onSubmit={handleAdd} editingTask={editingTask} />
      <TaskList tasks={tasks} onEdit={setEditingTask} onDelete={handleDelete} />
    </div>
  );
};

export default App;
