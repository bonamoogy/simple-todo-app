const { Sequelize } = require("sequelize");
const UserModel = require("./user");
const TodoModel = require("./todo");

const sequelize = new Sequelize(
  process.env.DB_NAME || "todosdb",
  process.env.DB_USER || "root",
  process.env.DB_PASS || "",
  {
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 3306,
    dialect: "mysql",
    logging: false,
  }
);

const User = UserModel(sequelize);
const Todo = TodoModel(sequelize);

User.hasMany(Todo, {
  foreignKey: "userId",
  as: "todos",
});

Todo.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

module.exports = { sequelize, User, Todo };
