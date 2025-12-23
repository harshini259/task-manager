import express, { type Request, type Response } from "express";
import { type Task } from "./types.js";
import { createTask, getUser, getTask, updateTask, deleteTask } from "./db.js";

const app = express();
app.use(express.json());

const USER = '54591e5f-2ec3-4bb6-bd66-b9eeebb2281a';

app.post("/tasks", async (req: Request, res: Response) => {
    const { name } = req.body;
    if (name == undefined || name == '') {
        return res.status(400).json({
            "message": "task shouldn't be empty"
        })
    }
    const task = await createTask(name, USER);

    res.status(200).json(task);
});

app.get("/tasks/:id", async (req: Request, res: Response) => {
    const {id} = req.params;

    if (id == undefined) {
        return res.status(404).json({
            "message": "id shouldn't be empty"
        })
    }

    const task = await getTask(id);

    if (task == undefined) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
});

app.put("/tasks/:id", async (req,res)=>{
    const id = req.params.id;
    const {completed} = req.body;
    if(id == ''){
        res.status(400).json({
            message:"Id name is requird"
        })
        return
    }
    if(completed == undefined){
        res.status(400).json({
            message:"body should contain isCompleted"
        })
        return
    }
    const updatedTask = await updateTask(id, {completed});
    if (updatedTask == undefined) {
        return res.status(404).json({
            message:"Id not found"
        })           
    }
    res.status(200).json(updatedTask);
})

app.delete("/tasks/:id",async (req,res)=>{
    const id = req.params.id;
    if(id == undefined || id == ''){
        return res.status(400).json({
            message:"Id name is requird"
        })
    }
    await deleteTask(id);
    return res.json({
        message: "Task deleted successfully",
    });
})

app.get("/users/:id", async (req, res) => {
   const id = req.params.id;
   const user = await getUser(id);
   res.json(user);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
