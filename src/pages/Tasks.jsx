import { useState, useEffect } from 'react';
import { fetchTodos } from '../services/taskApi'; // API замаа шалгаарай
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // 1. Анхны өгөгдлийг API-аас авах
  useEffect(() => {
    fetchTodos()
      .then((data) => {
        setTasks(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // 2. Шинэ task нэмэх функц
  const addTask = (e) => {
    e.preventDefault();
    if (newTitle.trim().length < 3) {
      setError('Title must be at least 3 characters');
      return;
    }
    
    const newTask = { 
      id: Date.now(), 
      title: newTitle, 
      completed: false, 
      createdAt: new Date().toISOString() 
    };

    setTasks([newTask, ...tasks]); // Optimistic update
    setNewTitle('');
    setError('');
  };

  // 3. Төлөв солих (Complete/Uncomplete)
  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  // 4. Устгах функц
  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  if (loading) return <div className="text-center mt-4">Уншиж байна...</div>;

  return (
    <div className="container">
      <h1 className="mb-4">Tasks</h1>

      {/* Нэмэх хэсэг: task-form-wrapper класс нь доорх жагсаалтаас холдуулна */}
      <div className="task-form-wrapper">
        <Card>
          <form onSubmit={addTask}>
            <div style={{ marginBottom: '1rem' }}>
              <input 
                type="text" 
                placeholder="What needs to be done?" 
                value={newTitle} 
                onChange={(e) => setNewTitle(e.target.value)}
                style={{ width: '100%', marginBottom: error ? '5px' : '0' }}
              />
              {error && <p style={{ color: 'red', fontSize: '0.8rem' }}>{error}</p>}
            </div>
            <Button type="submit" variant="primary">Add Task</Button>
          </form>
        </Card>
      </div>

      {/* Жагсаалт хэсэг: task-list класс нь картуудыг хооронд нь зайтай болгоно */}
      <div className="task-list">
        {tasks.length === 0 ? (
          <p className="text-center">Одоогоор ажил байхгүй байна.</p>
        ) : (
          tasks.map(task => (
            <Card key={task.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <input 
                    type="checkbox" 
                    checked={task.completed} 
                    onChange={() => toggleTask(task.id)} 
                    style={{ width: 'auto', margin: 0 }}
                  />
                  <span style={{ 
                    textDecoration: task.completed ? 'line-through' : 'none',
                    opacity: task.completed ? 0.5 : 1 
                  }}>
                    {task.title}
                  </span>
                </div>
                <Button variant="secondary" onClick={() => deleteTask(task.id)}>
                  Delete
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};