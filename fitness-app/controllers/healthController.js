const { createCrudController } = require("./crudFactory");

module.exports = createCrudController({
  table: "health_record",
  idColumn: "health_id",
  sequence: "health_record_seq",
  selectColumns: ["health_id", "user_id", "blood_pressure", "sugar_level", "heart_rate", "notes", "recorded_at"],
  insertColumns: ["user_id", "blood_pressure", "sugar_level", "heart_rate", "notes"],
  updateColumns: ["user_id", "blood_pressure", "sugar_level", "heart_rate", "notes"],
});
