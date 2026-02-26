import { useEffect, useRef, useState } from 'react'
import './App.css'
import TaskBox from './components/taskBox'

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  function handleCompleted(id: number) {
    setTasks(prev => prev.map(task => {
      if (task.id === id) {
        return { ...task, completed: !task.completed }
      }
      return task;
    }))
  }

  function saveTask(id: number, newTitle: string) {
    setTasks(prev => prev.map(task => {
      if (task.id === id) {
        return { ...task, title: newTitle }
      }
      return task;
    }))
  }

  function deleteTask(id: number) {
    setTasks(prev => prev.filter(task => task.id !== id))
  }

  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then(response => response.json())
      .then(json => setTasks(json))
  }, [])
  return (
    <div className="app">
      <header className="app-header">
        <h1>My Todo List</h1>
      </header>
      <div className='addTask'>
        <input ref={input} placeholder='Add new task' />
        <button onClick={() => {
          if (!input.current?.value.length) {
            return;
          }
          setTasks([...tasks, { id: tasks.length + 1, title: input.current.value, completed: false }]);
          if (input.current) input.current.value = '';
        }}>Add</button>
      </div>

      <div className='tasks-container'>
        {tasks.map((task) => (
          <TaskBox
            key={task.id}
            description={task.title}
            saveEdit={(newTitle) => saveTask(task.id, newTitle)}
            completed={task.completed}
            handleCompleted={() => handleCompleted(task.id)}
            deleteTask={() => deleteTask(task.id)}
          />
        ))}
      </div>
    </div>
  )
}

export default App  
