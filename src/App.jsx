import { Content } from './components/Content'
import { Header } from './components/Header'
import { InputTask } from './components/InputTask'
import { useEffect, useState } from 'react';

function App() {
  const [tasks, setTask] = useState(() => {
    const savedData = localStorage.getItem('my_todo_list');
    return savedData ? JSON.parse(savedData) : [];
  });

  useEffect(() => {
    localStorage.setItem('my_todo_list', JSON.stringify(tasks));
  },[tasks]);

  const addTask = (newTask) => {
    setTask([...tasks, newTask]);
  }

  const deleteTask = (taskId) => {
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    setTask(updatedTasks);
  }

  return (
    <>
      <Header />
      <InputTask onAddTask={addTask}/>
      <Content tasks={tasks} onDeleteTask={deleteTask}/>
    </>
  )
}

export default App
