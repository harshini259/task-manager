import {Pool} from "pg";
import {Task, User} from "./types.js";
import { Deflate } from "zlib";

const pool = new Pool({
  user: "",
  host: "localhost",
  database: "postgres",
  password: "",
  port: 5432
});

// test connection
pool.connect()
  .then(() => console.log("Connected to PostgreSQL"))
  .catch(err => console.error("Connection error", err.stack));


async function getUser(user_id: string) : Promise<User|undefined> {
  const query = 'SELECT id, user_name, email FROM users WHERE id = $1';
  const values = [user_id];
  const result = await pool.query(query, values);
  if (result.rowCount === 0) {
    return undefined;
  }
  const { id, user_name, email } = result.rows[0];
  return { id, user_name, email };
}
 
async function createTask(task_name: string, user_id: string) : Promise<Task>{
    const query = 'INSERT INTO tasks(task, user_id, last_updated_time) VALUES($1, $2, $3) RETURNING id, task, user_id, completed, last_updated_time, created_time';
    const values = [task_name, user_id, new Date().toISOString()];
    const result = await pool.query(query,values);
    const data = result.rows[0];
    return {
        id: data.id,
        name: data.task,
        completed: data.completed
    }
}

async function getTask(id: string): Promise<Task|undefined> {
    const query = `
        SELECT
            ID,
            TASK,
            COMPLETED,
            CREATED_TIME,
            LAST_UPDATED_TIME,
            USER_ID
        FROM TASKS
        WHERE ID = $1
    `;
    const values = [id]
    const result = await pool.query(query, values);
    if (result.rowCount == 0 ) {
        return undefined;
    }
    const row = result.rows[0];
    return {
            id: row.id,
            name: row.task,
            completed: row.completed,
            created_time: row.created_time,
            last_update_time: row.last_updated_time,
            user_id: row.user_id
    };
}

async function updateTask(id: string,data: {completed: boolean}) : Promise<Task|undefined>{
    const task = await getTask(id);
    if (task == undefined) {
        return undefined
    }
    const query = `
        UPDATE TASKS
        SET COMPLETED = $1
        WHERE ID = $2
        RETURNING id, task, user_id, completed
    `;
    const values = [data.completed,id];
    const result = await pool.query(query,values);
    const row = result.rows[0];
    return {
        id: row.id,
        name: row.task,
        completed: row.completed,
        user_id: row.user_id
    }
}

async function deleteTask(id: string){
    const query = `
        DELETE FROM TASKS WHERE ID = $1
    `;
    const value=[id]
    const result = await pool.query(query,value)
}

export {getUser, createTask, getTask, updateTask, deleteTask};
