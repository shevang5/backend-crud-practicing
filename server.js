const express = require('express');
const connectDB = require('./src/db/db');
const notemodel = require('./src/models/note.model');


const app = express();

app.use(express.json());

app.post("/notes", async(req, res) => {
    const {title, description} = req.body;
    console.log(title, description);
    await notemodel.create({title, description});
    
    res.json({message: "Note created successfully"});
})

app.get("/notes", async(req, res) => {
    const notes = await notemodel.find();
    res.json(notes);
})

app.delete("/notes/:id", async(req, res)=>{
    const noteId = req.params.id;
    await notemodel.findByIdAndDelete({
        _id: noteId
    });
    res.json({message: "Note deleted successfully"});
})

app.patch("/notes/:id", async(req, res)=>{
   const noteId = req.params.id;
   const {title, description} = req.body;
   await notemodel.findOneAndUpdate({
       _id: noteId
   },{
    title: title,
    description: description
   })
   res.json({message: "Note updated successfully"});
})

connectDB();
app.listen(3000, () => {
    console.log("Server is running on port 3000");
})