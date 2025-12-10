import express from "express";
import { randomUUID } from 'node:crypto';


const app = express()
app.use(express.json())
const tasks={}

app.get("/",(req,res)=>{
    res.send("Task API is running ✅")
})

app.post("/tasks",(req,res)=>{
    const name=req.body.name
    if(!name){
        return res.status(400).json({
            message:"task name is requird"
        })
    }
    const id = randomUUID();
    tasks[id]={
        id,
        name,
        isCompleted: false,
    }
    res.status(201).json({
        message: "Task Created",
        id,
    })
})

app.get("/tasks/:id",(req, res) => {
    const id = req.params.id;
    if(id == undefined || id == ''){
        res.status(400).json({
            message:"Id name is requird"
        })
        return
    }
    if(id in tasks){
        return res.status(200).json(tasks[id])
    }
    return res.status(404).json({message: "id not found in tasks"})
})

app.put("/tasks/:id",(req,res)=>{
    const id = req.params.id;
    const data = req.body;
    if(id == undefined || id == ''){
        res.status(400).json({
            message:"Id name is requird"
        })
        return
    }
    if(data.isCompleted == undefined){
        res.status(400).json({
            message:"body should contain isCompleted"
        })
        return
    }
    if (!id in tasks) {
        res.status(404).json({
            message:"Id not found"
        })
        return        
    }
    tasks[id].isCompleted=data.isCompleted;
    res.status(200).json(tasks[id]);
})

app.delete("/tasks/:id",(req,res)=>{
    const id = req.params.id;
    if(id == undefined || id == ''){
        return res.status(400).json({
            message:"Id name is requird"
        })
    }
    delete tasks[id]
    return res.json({
        message: "Task deleted successfully",
    });
})

app.listen(3000,()=>{
    console.log("serve running on port 3000")
})

