const PORT = 1999;
const router = require("./routes/userRoutes");
const express = require("express");
const app = express();
app.use(express.json());
app.use(router);

app.listen (PORT, ()=>{
    console.log(`My server is running on port: ${PORT}`);
});