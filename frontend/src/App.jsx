import { useState, useEffect } from 'react';

// Main App Component
function App() {
  const [todos, setTodos] = useState([]);

  // Fetch todos from the backend when the component mounts
  useEffect(() => {
    fetch('http://localhost:3000/todos')
      .then(async (res) => {
        const json = await res.json();
        setTodos(json.todos);
      })
      .catch(error => console.error('Error fetching todos:', error));
  }, []); // Empty dependency array means this runs once on mount

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>To-Do List</h1>
      <CreateTodo setTodos={setTodos} />
      <Todos todos={todos} setTodos={setTodos} />
    </div>
  );
}

// Component for creating a new todo
function CreateTodo({ setTodos }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const addTodo = () => {
    if (!title || !description) {
      alert('Title and description cannot be empty!');
      return;
    }
    fetch('http://localhost:3000/todo', {
      method: 'POST',
      body: JSON.stringify({
        title: title,
        description: description,
      }),
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then(async (res) => {
        if (res.ok) {
          const json = await res.json();
          // Update the frontend state to reflect the new todo
          setTodos(prevTodos => [...prevTodos, json.todo]);
          setTitle('');
          setDescription('');
        } else {
          alert('Failed to add todo');
        }
      })
      .catch(error => console.error('Error adding todo:', error));
  };

  return (
    <div style={styles.createTodoContainer}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={styles.input}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={styles.input}
      />
      <button onClick={addTodo} style={styles.button}>Add a todo</button>
    </div>
  );
}

// Component for displaying the list of todos
function Todos({ todos, setTodos }) {
  const markAsCompleted = (id) => {
    fetch('http://localhost:3000/completed', {
      method: 'PUT',
      body: JSON.stringify({ id }),
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then(res => {
        if (res.ok) {
          // Update the state on the frontend to reflect the change
          setTodos(prevTodos =>
            prevTodos.map(todo =>
              todo._id === id ? { ...todo, completed: true } : todo
            )
          );
        } else {
          alert('Failed to mark as completed');
        }
      })
      .catch(error => console.error('Error updating todo:', error));
  };

  return (
    <div style={styles.todosContainer}>
      {todos.map((todo) => (
        <div key={todo._id} style={styles.todoItem}>
          <h2>{todo.title}</h2>
          <p>{todo.description}</p>
          <button
            onClick={() => markAsCompleted(todo._id)}
            style={styles.completeButton}
            disabled={todo.completed}
          >
            {todo.completed ? 'Completed' : 'Mark as Complete'}
          </button>
        </div>
      ))}
    </div>
  );
}

// Basic styling
const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    maxWidth: '600px',
    margin: '40px auto',
    padding: '20px',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  header: {
    textAlign: 'center',
    color: '#333',
  },
  createTodoContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '20px',
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '4px',
    border: '1px solid #ddd',
  },
  button: {
    padding: '10px 15px',
    fontSize: '16px',
    borderRadius: '4px',
    border: 'none',
    backgroundColor: '#007bff',
    color: 'white',
    cursor: 'pointer',
  },
  todosContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  todoItem: {
    padding: '15px',
    backgroundColor: 'white',
    borderRadius: '4px',
    border: '1px solid #eee',
  },

  completeButton: {
    padding: '8px 12px',
    fontSize: '14px',
    borderRadius: '4px',
    border: 'none',
    backgroundColor: '#28a745',
    color: 'white',
    cursor: 'pointer',
  }
};


export default App;