import express, { type Request, type Response } from "express";
import { type Task } from "./types.js";

const app = express();
app.use(express.json());


const tasks: Map<string, Task> = new Map();

app.post("/tasks", (req: Request, res: Response) => {
    const id = crypto.randomUUID();
    const { name } = req.body;
    const task: Task = { id, name, completed: false };

    tasks.set(id, task);

    res.status(200).json({
        message: "Task created",
        task
    });
});

app.get("/tasks/:id", (req: Request, res: Response) => {
    const id = req.params.id;

    if (id == undefined) {
        return res.status(4004).json({
            "message": "id shouldn't be empty"
        })
    }

    if (!tasks.has(id)) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json(tasks.get(id));
});

app.put("/tasks/:id",(req,res)=>{
    const id = req.params.id;
    const {completed} = req.body;
    if(id == undefined || id == ''){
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
    if (!tasks.has(id)) {
        return res.status(404).json({
            message:"Id not found"
        })           
    }
    tasks.get(id)!.completed=completed;
    res.status(200).json(tasks.get(id));
})

app.delete("/tasks/:id",(req,res)=>{
    const id = req.params.id;
    if(id == undefined || id == ''){
        return res.status(400).json({
            message:"Id name is requird"
        })
    }
    tasks.delete(id);
    return res.json({
        message: "Task deleted successfully",
    });
})

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
