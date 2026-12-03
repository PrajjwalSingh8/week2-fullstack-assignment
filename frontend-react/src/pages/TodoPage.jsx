import { useState } from 'react';

export default function TodoPage() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([{ id: 1, text: 'Complete Week 2 React Assignment' }]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    setTodos([...todos, { id: Date.now(), text: task }]);
    setTask('');
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div style={{ padding: '20px', maxWidth: '450px' }}>
      <h2>React To-Do App</h2>
      <form onSubmit={handleAdd} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <input type="text" placeholder="Enter a new task..." value={task} onChange={(e) => setTask(e.target.value)} style={{ flex: 1, padding: '8px' }} />
        <button type="submit">Add</button>
      </form>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((item) => (
          <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', border: '1px solid #ddd', marginBottom: '8px', borderRadius: '6px' }}>
            <span>{item.text}</span>
            <button onClick={() => handleDelete(item.id)} style={{ color: 'red' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
