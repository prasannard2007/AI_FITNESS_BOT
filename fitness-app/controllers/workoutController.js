const { createCrudController } = require("./crudFactory");

module.exports = createCrudController({
  table: "workout_plan",
  idColumn: "workout_id",
  sequence: "workout_plan_seq",
  selectColumns: ["workout_id", "user_id", "workout_name", "workout_type", "duration", "intensity", "created_at"],
  insertColumns: ["user_id", "workout_name", "workout_type", "duration", "intensity"],
  updateColumns: ["user_id", "workout_name", "workout_type", "duration", "intensity"],
});
