const express=require('express')
const bodyParser=require('body-parser')
const app=express()
const port=5000

app.use(bodyParser.urlencoded({extended:false}))
// SERVER TEKA ASA FORM DATA READ KORAR JONNO UPORER CODE USE KORA HOY.
app.use(bodyParser.json())
// SERVER TEKA ASA JSON DATA AR JONNO UPORER CODE USE KORA HOY.

app.get('/',(req,res)=>{
    res.sendFile(__dirname+'/views/index.html')
})
app.get('/circle',(req,res)=>{
    res.sendFile(__dirname+'/views/circle.html')
})
app.get('/triangle',(req,res)=>{
    res.sendFile(__dirname+'/views/triangle.html')
})

app.post('/circle',(req,res)=>{
    const radius=req.body.radius
    const area=Math.PI * radius * radius;
    res.send(`<h2>Area of circle is :${area}</h2>`)
})
app.post('/triangle',(req,res)=>{
    const base=req.body.base
    const height=req.body.height
    const area=0.5*base*height
    res.send(`<h2>Area of triangle is :${area}</h2>`)
})

app.listen(port,()=>{
    console.log(`Server is running succesfully at http://localhost:${port}`)
})