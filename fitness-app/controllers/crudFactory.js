const { getConnection, oracledb } = require("../config/db");

function createCrudController({
  table,
  idColumn,
  sequence,
  selectColumns,
  insertColumns,
  updateColumns,
}) {
  const selectList = selectColumns.join(", ");

  return {
    getAll: async (_, res) => {
      let connection;
      try {
        connection = await getConnection();
        const result = await connection.execute(`SELECT ${selectList} FROM ${table} ORDER BY ${idColumn}`);
        res.status(200).json(result.rows);
      } catch (error) {
        res.status(500).json({ message: `Error fetching ${table}`, error: error.message });
      } finally {
        if (connection) await connection.close();
      }
    },

    getById: async (req, res) => {
      let connection;
      try {
        connection = await getConnection();
        const result = await connection.execute(
          `SELECT ${selectList} FROM ${table} WHERE ${idColumn} = :id`,
          { id: Number(req.params.id) }
        );
        if (!result.rows.length) return res.status(404).json({ message: "Record not found" });
        res.status(200).json(result.rows[0]);
      } catch (error) {
        res.status(500).json({ message: `Error fetching ${table} by id`, error: error.message });
      } finally {
        if (connection) await connection.close();
      }
    },

    create: async (req, res) => {
      let connection;
      try {
        connection = await getConnection();
        const binds = {};
        insertColumns.forEach((column) => {
          binds[column] = req.body[column] ?? null;
        });

        // Example sequence usage: <SEQUENCE>.NEXTVAL
        const sql = `INSERT INTO ${table} (${idColumn}, ${insertColumns.join(", ")}) VALUES (${sequence}.NEXTVAL, ${insertColumns
          .map((c) => `:${c}`)
          .join(", ")})`;

        await connection.execute(sql, binds, { autoCommit: true });
        res.status(201).json({ message: "Record created" });
      } catch (error) {
        res.status(500).json({ message: `Error creating ${table}`, error: error.message });
      } finally {
        if (connection) await connection.close();
      }
    },

    update: async (req, res) => {
      let connection;
      try {
        connection = await getConnection();
        const binds = { id: Number(req.params.id) };
        updateColumns.forEach((column) => {
          binds[column] = req.body[column] ?? null;
        });

        const setClause = updateColumns.map((c) => `${c} = :${c}`).join(", ");
        const result = await connection.execute(
          `UPDATE ${table} SET ${setClause} WHERE ${idColumn} = :id`,
          binds,
          { autoCommit: true }
        );

        if (!result.rowsAffected) return res.status(404).json({ message: "Record not found" });
        res.status(200).json({ message: "Record updated" });
      } catch (error) {
        res.status(500).json({ message: `Error updating ${table}`, error: error.message });
      } finally {
        if (connection) await connection.close();
      }
    },

    remove: async (req, res) => {
      let connection;
      try {
        connection = await getConnection();
        const result = await connection.execute(
          `DELETE FROM ${table} WHERE ${idColumn} = :id`,
          { id: Number(req.params.id) },
          { autoCommit: true }
        );
        if (!result.rowsAffected) return res.status(404).json({ message: "Record not found" });
        res.status(200).json({ message: "Record deleted" });
      } catch (error) {
        res.status(500).json({ message: `Error deleting ${table}`, error: error.message });
      } finally {
        if (connection) await connection.close();
      }
    },
  };
}

module.exports = { createCrudController };
