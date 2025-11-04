const { Todo } = require("../models");

exports.createTodo = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ message: "title required" });

    const todo = await Todo.create({ title, description, userId: req.user.id });
    return res.json(todo);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "server error" });
  }
};

exports.getTodos = async (req, res) => {
  try {
    const todos = await Todo.findAll({ where: { userId: req.user.id } });
    return res.json(todos);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "server error" });
  }
};

exports.getTodoById = async (req, res) => {
  try {
    const todo = await Todo.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (!todo) return res.status(404).json({ message: "not found" });
    return res.json(todo);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "server error" });
  }
};

exports.updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!todo) return res.status(404).json({ message: "not found" });

    const { title, description, isDone } = req.body;
    todo.title = title ?? todo.title;
    todo.description = description ?? todo.description;
    if (typeof isDone === "boolean") todo.isDone = isDone;

    await todo.save();
    return res.json(todo);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "server error" });
  }
};

exports.deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!todo) return res.status(404).json({ message: "not found" });

    await todo.destroy();
    return res.json({ message: "deleted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "server error" });
  }
};
