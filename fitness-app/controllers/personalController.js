const { createCrudController } = require("./crudFactory");

module.exports = createCrudController({
  table: "personal_info",
  idColumn: "personal_id",
  sequence: "personal_info_seq",
  selectColumns: ["personal_id", "user_id", "weight", "bmi", "body_type", "fitness_goal"],
  insertColumns: ["user_id", "weight", "bmi", "body_type", "fitness_goal"],
  updateColumns: ["user_id", "weight", "bmi", "body_type", "fitness_goal"],
});
