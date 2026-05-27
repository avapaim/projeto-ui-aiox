import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");

  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    let timer;

    if (isRunning) {
      timer = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        }

        if (seconds === 0) {
          if (minutes === 0) {
            clearInterval(timer);
            setIsRunning(false);
            alert("Tempo finalizado!");
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        }
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRunning, seconds, minutes]);

  function addTask() {
    if (taskInput.trim() === "") return;

    setTasks([...tasks, taskInput]);
    setTaskInput("");
  }

  function removeTask(index) {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  }

  function startTimer() {
    setIsRunning(true);
  }

  function stopTimer() {
    setIsRunning(false);
  }

  function resetTimer() {
    setMinutes(25);
    setSeconds(0);
    setIsRunning(false);
  }

  return (
    <div className="container">
      <h1>Dev Productivity Timer</h1>

      <div className="timer-box">
        <h2>
          {String(minutes).padStart(2, "0")}:
          {String(seconds).padStart(2, "0")}
        </h2>

        <div className="buttons">
          <button onClick={startTimer}>Iniciar</button>
          <button onClick={stopTimer}>Pausar</button>
          <button onClick={resetTimer}>Resetar</button>
        </div>
      </div>

      <div className="tasks-box">
        <h2>Tarefas</h2>

        <div className="task-input">
          <input
            type="text"
            placeholder="Digite uma tarefa"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />

          <button onClick={addTask}>Adicionar</button>
        </div>

        <ul>
          {tasks.map((task, index) => (
            <li key={index}>
              {task}

              <button onClick={() => removeTask(index)}>X</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;