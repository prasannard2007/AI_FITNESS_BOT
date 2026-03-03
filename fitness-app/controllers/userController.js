const { createCrudController } = require("./crudFactory");

module.exports = createCrudController({
  table: "app_user",
  idColumn: "user_id",
  sequence: "app_user_seq",
  selectColumns: ["user_id", "name", "email", "password", "age", "gender", "height", "created_at"],
  insertColumns: ["name", "email", "password", "age", "gender", "height"],
  updateColumns: ["name", "email", "password", "age", "gender", "height"],
});
