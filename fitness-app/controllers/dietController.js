const { createCrudController } = require("./crudFactory");

module.exports = createCrudController({
  table: "diet_plan",
  idColumn: "diet_id",
  sequence: "diet_plan_seq",
  selectColumns: ["diet_id", "user_id", "plan_name", "calories", "protein", "carbs", "fats", "meal_timing", "created_at"],
  insertColumns: ["user_id", "plan_name", "calories", "protein", "carbs", "fats", "meal_timing"],
  updateColumns: ["user_id", "plan_name", "calories", "protein", "carbs", "fats", "meal_timing"],
});
