// console.log('hello');
const express = require('express');
const app = express();
const dotenv = require('dotenv')
const mongoose = require('mongoose');
const userRoute = require("./routes/user.route")
dotenv.config()
const cors = require('cors')

app.use(cors());
const users = []


const port = process.env.PORT
const URI = process.env.MONGODB_URI;

app.use(cors());
app.set('view engine', 'ejs')
app.use(express.json());
app.use(express.urlencoded({extended:true}))

mongoose.connect(URI)
.then(()=>{
    console.log("connected to MongoDB");
    
})
.catch((err)=>{
    console.log("Error connecting to MongoDB", err);
    
})
app.use("/user", userRoute);

// app.set('view engine', 'ejs')
// app.use(express.json());
// app.use(express.urlencoded({extended: true}))

// app.get("/", )

// app.get("/signin", (req, res)=>{
//     res.render("signin")
// })

// app.post("/register",)

// app.get('/home', (req, res)=>{
//     res.send('welcome home')
//     console.log('welcome');
    
// })

app.listen(port, ()=>{
    console.log('hello world');
console.log(port);

})



