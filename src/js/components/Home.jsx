import React, { useState } from 'react';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const addTask = (e) => {
    if (e.key === 'Enter' && inputValue) {
      setTasks([...tasks, { text: inputValue, completed: false }]);
      setInputValue('');
    }
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const markAsCompleted = (index) => {
    deleteTask(index); // Eliminar la tarea completada
  };

  return (
    <div>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={addTask}
        placeholder="Agregar tarea"
      />
      <TaskList tasks={tasks} onDelete={deleteTask} onComplete={markAsCompleted} />
      {tasks.length === 0 && <p>No hay tareas, añadir tareas</p>}
    </div>
  );
};

const TaskList = ({ tasks, onDelete, onComplete }) => {
  return (
    <ul>
      {tasks.map((task, index) => (
        <Task key={index} task={task} onDelete={() => onDelete(index)} onComplete={() => onComplete(index)} />
      ))}
    </ul>
  );
};

const Task = ({ task, onDelete, onComplete }) => {
  return (
    <li onMouseEnter={() => {/* Mostrar ícono de eliminar */}} onMouseLeave={() => {/* Ocultar ícono de eliminar */}}>
      {task.text}
      <button onClick={onComplete}>✔️</button>
      <button onClick={onDelete}>❌</button>
    </li>
  );
};

export default App;
