import { Pool } from "pg";
const pool = new Pool({
    user: "",
    host: "localhost",
    database: "postgres",
    password: "",
    port: 5432
});
console.log("Hello");
// test connection
pool.connect()
    .then(() => console.log("Connected to PostgreSQL"))
    .catch(err => console.error("Connection error", err.stack));
export { pool };
