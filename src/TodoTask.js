import { useState } from "react"
import './App.css'

export default function Todo() {
    const [tasks, setTasks] = useState([
        { id: 1, text: "My Todo 1", status: "todo" },
        { id: 2, text: "My Todo 2", status: "inprogress" },
        { id: 3, text: "My Todo 3", status: "done" }
    ]);
    const [newTask, setNewTask] = useState("")

    const addTask = () => {
        if (newTask.trim() !== "") {
            setTasks((prev) => [...prev, { id: Date.now(), text: newTask, status: "todo" }])
            setNewTask("");
        }
    }

    const handleStatusChange = (id) => {
        setTasks((prev) =>
            prev.map((task) => {
                if (task.id === id) {
                    if (task.status == 'todo') return { ...task, status: "inprogress" }
                    if (task.status == 'inprogress') return { ...task, status: "done" }
                    if (task.status == 'done') return { ...task, status: "todo" }
                }
                return task;
            })
        )
    }

    return (
        <>
            <div style={{ display: "flex", gap: "4px" }}>
                <input type="text" placeholder="Enter a new Todo" value={newTask} onChange={(e) => setNewTask(e.target.value)} />
                <button onClick={addTask} style={{ padding: "0px 30px" }}>Add</button>
            </div>
            <div style={{ display: "flex", gap: "4px" }}>
                <div>
                    <h2>Todo</h2>
                    {tasks.filter((t) => t.status == 'todo')
                        .map((tsk) => (
                            <p key={tsk.id} onClick={() => handleStatusChange(tsk.id)}>{tsk.text}</p>
                        ))
                    }
                </div>
                <div>
                    <h2 style={{ color: "Orange" }}>In Progress</h2>
                    {tasks.filter((t) => t.status == 'inprogress')
                        .map((tsk) => (
                            <p key={tsk.id} onClick={() => handleStatusChange(tsk.id)}>{tsk.text}</p>
                        ))
                    }
                </div>
                <div>
                    <h2 style={{ color: "green" }}>Completed</h2>
                    {tasks.filter((t) => t.status == 'done')
                        .map((tsk) => (
                            <p key={tsk.id} onClick={() => handleStatusChange(tsk.id)} style={{ textDecoration: 'line-through' }}>{tsk.text}</p>
                        ))
                    }
                </div>
            </div>
        </>
    )
}