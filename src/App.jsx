// import React, { useState } from 'react';

// function App() {
//   const [tasks, setTasks] = useState([]);
//   const [input, setInput] = useState('');

//   const addTask = () => {
//     if (input.trim() !== '') {
//       setTasks([...tasks, input]);
//       setInput('');
//     }
//   };

//   const removeTask = (index) => {
//     const newTasks = tasks.filter((_, i) => i !== index);
//     setTasks(newTasks);
//   };

//   return (
//     <div className="app">
//       <h1>React To-Do List</h1>
//       <div className="input-container">
//         <input
//           type="text"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Add a task..."
//         />
//         <button onClick={addTask}>Add</button>
//       </div>

//       <ul>
//         {tasks.map((task, index) => (
//           <li key={index}>
//             {task} <button onClick={() => removeTask(index)}>X</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;
