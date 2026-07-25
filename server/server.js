require("dotenv").config();
const express= require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const Note = require("./models/Note");
const noteRoutes = require("./routes/noteRoutes");

const PORT = process.env.PORT || 5000;

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/notes", noteRoutes);

app.get("/",(req,res)=>{
    res.send("Home route");
})


app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});