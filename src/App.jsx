import { useRef, useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [selectedTab, setSelectedTab] = useState('todo')
  const descriptionInputRef = useRef(null)

  const handleAddTask = () => {
    if (!title.trim() || !description.trim()) {
      alert('Both title and description are required!')
      return
    }
    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      completed: false
    }
    setTasks((currentTasks) => [...currentTasks, newTask])
    setTitle('')
    setDescription('')
    if (descriptionInputRef.current) {
      descriptionInputRef.current.style.height = '40px'
    }
    setSelectedTab('todo')
  }

  const handleDescriptionChange = (event) => {
    const input = event.currentTarget
    input.style.height = '40px'
    input.style.height = `${input.scrollHeight}px`
    setDescription(input.value)
  }

  const handleToggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const handleDeleteTask = (taskId) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId))
  }

  const visibleTasks = tasks.filter(
    (task) => task.completed === (selectedTab === 'completed')
  )

  return (
    <div>
      <div className="heading">
        <h1>MY WORK</h1>
        <span className="subheading">to do list</span>
      </div>

      <div className="add-task">
        <div className="input-labels">
          <label htmlFor="task-title">Title:</label>
          <label htmlFor="task-desc">Description:</label>
        </div>

        <div className="input-row">
          <input
            id="task-title"
            type="text"
            placeholder="what are you going to do?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            id="task-desc"
            ref={descriptionInputRef}
            placeholder="Description of your To Do"
            rows={1}
            value={description}
            onChange={handleDescriptionChange}
          />
          <button className="add-btn" onClick={handleAddTask}>Add</button>
        </div>
      </div>

      <div
        className={`type-of-tasks${selectedTab === 'completed' ? ' completed-selected' : ''}`}
      >
        <button
          id="to-do"
          aria-pressed={selectedTab === 'todo'}
          onClick={() => setSelectedTab('todo')}
        >
          To Do
        </button>
        <button
          id="completed"
          aria-pressed={selectedTab === 'completed'}
          onClick={() => setSelectedTab('completed')}
        >
          Completed
        </button>
      </div>

      <div className="notebook-container">
        <div className="notebook-table">
          <div className="spiral-inside">
            {Array.from({ length: 15 }).map((_, i) => (
              <div key={i} className="spiral-ring"></div>
            ))}
          </div>

          {visibleTasks.map((task) => (
            <div
              key={task.id}
              className={`notebook-lines task-row${task.completed ? ' completed-task' : ''}`}
            >
              <div className="task-content">
                <strong>{task.title}</strong>
                <span>{task.description}</span>
              </div>
              <div className="task-actions">
                <button
                  type="button"
                  className="delete-task"
                  aria-label="Delete task"
                  onClick={() => handleDeleteTask(task.id)}
                >
                  ×
                </button>
                <button
                  type="button"
                  className="complete-task"
                  aria-label={task.completed ? 'Mark task as not completed' : 'Mark task as completed'}
                  onClick={() => handleToggleTask(task.id)}
                >
                  ✓
                </button>
              </div>
            </div>
          ))}

          {Array.from({ length: Math.max(0, 8 - visibleTasks.length) }).map((_, i) => (
            <div key={`empty-${i}`} className="notebook-lines"></div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
