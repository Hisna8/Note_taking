require("dotenv").config();
const express=require("express");
const app=express();
app.use(express.json());

let notes=[
    {id:1,note:" i have a lot of things to do today"},
    {id:2,note:" bought the cosmos on date monday july 20 2026"},
]
app.get("/notes",(req,res)=>{
    res.status(200).json(notes);
});
app.post('/notes',(req,res)=>{
        const { note } = req.body;
    if (!note || note.trim() === "") {
    return res.status(400).json({
        message: "Note is required"
    });
}
        const newNote = {
        id: notes.length + 1,
        note
    };
        notes.push(newNote);
    res.status(201).json(newNote);
});

app.patch('/notes/:id', (req, res) => {

    const note = notes.find((n) => n.id === parseInt(req.params.id));

    if (!note) return res.status(404).json({ message: 'Note not found' });

    Object.assign(note, req.body);

    res.status(200).json(note);

});

app.delete('/notes/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const initialLength = notes.length;

    notes = notes.filter((n) => n.id !== id);

    if (notes.length === initialLength)
        return res.status(404).json({ error: 'Not found' });

    res.status(204).send();
});





app.use((err,req,res,next)=>{
    res.status(500).json({error:"Server Error"})
})


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});