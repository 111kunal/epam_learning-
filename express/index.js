const express = require("express");
const items = require("./routes/items");
const routes = require("./routes/router");

const app = express();
app.use('/api',items);
app.use('/api/auth',routes);

const PORT = 5000;

app.listen(PORT,()=>{
    console.log(`app is listening on port ${PORT}`);
})