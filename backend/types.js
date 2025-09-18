const zod = require('zod');

// Schema for creating a todo
const createTodoSchema = zod.object({
  title: zod.string().min(1, { message: "Title cannot be empty" }),
  description: zod.string().min(1, { message: "Description cannot be empty" }),
});

// Schema for updating a todo (marking as complete)
const updateTodoSchema = zod.object({
  id: zod.string().regex(/^[0-9a-fA-F]{24}$/, { message: "Invalid Todo ID" }), // Validates MongoDB ObjectId
});

module.exports = {  
  createTodoSchema,
  updateTodoSchema,
};

