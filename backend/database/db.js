const { Pool } = require("pg");

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "WSO2_testdb",
    password: "nigest11",
    port: 5432,
});

module.exports = pool;