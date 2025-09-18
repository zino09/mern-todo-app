const express = require('express');
const cors = require('cors');
const { createTodoSchema, updateTodoSchema } = require('./types');
const { Todo } = require('./db');

const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(cors()); // Enable CORS for all routes

/*
Expected Body for POST:
{
  title: "string",
  description: "string"
}
*/
app.post('/todo', async (req, res) => {
  const createPayload = req.body;
  const parsedPayload = createTodoSchema.safeParse(createPayload);

  if (!parsedPayload.success) {
    res.status(411).json({
      msg: "You sent the wrong inputs",
      errors: parsedPayload.error.errors,
    });
    return;
  }

  // Put it in MongoDB
  try {
    const newTodo = await Todo.create({
      title: createPayload.title,
      description: createPayload.description,
      completed: false,
    });
    res.json({
      msg: 'Todo created successfully',
      todo: newTodo,
    });
  } catch (error) {
    res.status(500).json({ msg: 'Failed to create todo' });
  }
});

app.get('/todos', async (req, res) => {
  try {
    const todos = await Todo.find({});
    res.json({ todos });
  } catch (error) {
    res.status(500).json({ msg: 'Failed to fetch todos' });
  }
});

/*
Expected Body for PUT:
{
  id: "string" // a valid MongoDB ObjectId
}
*/
app.put('/completed', async (req, res) => {
  const updatePayload = { id: req.body.id };
  const parsedPayload = updateTodoSchema.safeParse(updatePayload);

  if (!parsedPayload.success) {
    res.status(411).json({
      msg: 'You sent the wrong inputs',
      errors: parsedPayload.error.errors,
    });
    return;
  }

  try {
    await Todo.updateOne(
      { _id: req.body.id },
      { completed: true }
    );
    res.json({
      msg: 'Todo marked as completed',
    });
  } catch (error) {
    res.status(500).json({ msg: 'Failed to update todo' });
  }
});

app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});

