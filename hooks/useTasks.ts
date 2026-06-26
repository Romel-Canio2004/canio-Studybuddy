import { useEffect, useState } from 'react';
import { loadData, saveData } from '@/services/storage';
import { Task } from '@/types/Task';

const TASKS_STORAGE_KEY = 'LazyTask_Tasks';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function load() {
      const stored = await loadData<Task[]>(TASKS_STORAGE_KEY);
      setTasks(stored ?? []);
      setReady(true);
    }

    load();
  }, []);

  useEffect(() => {
    if (!ready) {
      return;
    }

    saveData<Task[]>(TASKS_STORAGE_KEY, tasks);
  }, [ready, tasks]);

  const addTask = (task: Omit<Task, 'id' | 'createdAt' | 'status'>) => {
    const newTask: Task = {
      ...task,
      id: `${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    setTasks((current) => [newTask, ...current]);
  };

  const updateTask = (updatedTask: Task) => {
    setTasks((current) =>
      current.map((task) => (task.id === updatedTask.id ? updatedTask : task)),
    );
  };

  const deleteTask = (taskId: string) => {
    setTasks((current) => current.filter((task) => task.id !== taskId));
  };

  const toggleTaskComplete = (taskId: string) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: task.status === 'completed' ? 'pending' : 'completed',
            }
          : task,
      ),
    );
  };

  const clearTasks = () => {
    setTasks([]);
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    clearTasks,
  };
}
