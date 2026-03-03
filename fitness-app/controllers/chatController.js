const { createCrudController } = require("./crudFactory");

module.exports = createCrudController({
  table: "chat_message",
  idColumn: "chat_id",
  sequence: "chat_message_seq",
  selectColumns: ["chat_id", "user_id", "sender", "message", "timestamp"],
  insertColumns: ["user_id", "sender", "message"],
  updateColumns: ["user_id", "sender", "message"],
});
