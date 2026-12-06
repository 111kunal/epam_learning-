const express = require("express");
const items = require("./items");

const app = express();
app.use('/api',items);

const PORT = 5000;

app.listen(PORT,()=>{
    console.log(`app is listening on port ${PORT}`);
})