const express=require('express')
const bodyParser=require('body-parser')

const app=express()
app.use(bodyParser.urlencoded({extended:true}))
app.use(bodyParser.json())
const port=5000

app.get('/',(req,res)=>{
    res.sendFile(__dirname+"/index.html")
})
app.post('/',(req,res)=>{
    const name=req.body.name
    const email=req.body.email
    res.send(`<h2>The name is :${name}, </br> Email: ${email}</h2>`)
})

app.listen(port,()=>{
    console.log(`Server is running succesfully at http://localhost:${port}`)
})