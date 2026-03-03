const { createCrudController } = require("./crudFactory");

module.exports = createCrudController({
  table: "progress_tracker",
  idColumn: "progress_id",
  sequence: "progress_tracker_seq",
  selectColumns: ["progress_id", "user_id", "weight", "body_fat_percentage", "muscle_mass", "recorded_date"],
  insertColumns: ["user_id", "weight", "body_fat_percentage", "muscle_mass", "recorded_date"],
  updateColumns: ["user_id", "weight", "body_fat_percentage", "muscle_mass", "recorded_date"],
});
