
require('dotenv').config()
const express=require('express')
const app=express()
const port=8080 //defining the port number

app.get('/',(req,res)=>{
    res.send("Hello from the server");
})
app.get('/about',(req,res)=>{
    res.send("Hello , we welcome you in our channel")
})

app.get('/app',(req,res)=>{
    res.send("<h1>Hello from Server<h1>")
})
app.listen(process.env.PORT,()=>{
    console.log(`Listening on port ${port}`)
})
