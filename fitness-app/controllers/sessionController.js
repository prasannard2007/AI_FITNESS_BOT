const { createCrudController } = require("./crudFactory");

module.exports = createCrudController({
  table: "workout_session",
  idColumn: "session_id",
  sequence: "workout_session_seq",
  selectColumns: ["session_id", "workout_id", "calories_burned", "completion_status", "session_date"],
  insertColumns: ["workout_id", "calories_burned", "completion_status", "session_date"],
  updateColumns: ["workout_id", "calories_burned", "completion_status", "session_date"],
});
