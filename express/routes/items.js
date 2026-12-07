const express = require('express');
const app = express.Router();

app.get('/',(req, res) =>{
    res.send("hellow world");
})

app.post('/about',(req,res) => {
    res.send("this is about section");
})

app.post('/about/:id',(req,res) => {
    const id = req.params.id;
    res.send(`the id is ${id}`)
})

module.exports = app;