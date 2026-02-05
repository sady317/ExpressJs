const express=require('express')
const app=express()
const port=4000

const bodyParser=require('body-parser')
app.use(bodyParser.urlencoded())
app.use(bodyParser.json())

app.get('/register',(req,res)=>{
    res.sendFile(__dirname+"/index.html")
})

//USE OF QUERY
// app.get("/",(req,res)=>{
    //     // const id=req.query.id;
    //     // const name=req.query.name;
    //     const{id,name}=req.query
    //     res.send(`<h1>student name is ${name}, <br/> id is ${id}</h1>`)
    
    // })
    
    //USE OF PARAMS
// app.get("/userId/:id/userAge/:age",(req,res)=>{
//     const id=req.params.id;
//     const age=req.params.age;
//     res.send(`<h1>student id is ${id}, <br/> age is ${age}</h1>`)
   
// })


    //USE OF PARAMS
// app.get("/",(req,res)=>{
//     const id=req.header('id')
//     const name=req.header('name')
//     res.send(`<h1>student id is ${id}, <br/> name is ${name}</h1>`)
   
// })



app.post('/register',(req,res)=>{
    const fullName=req.body.fullName
    const age=req.body.age
 res.send(`<h2>Your name is ${fullName} and age is ${age}</h2>`)

})

app.listen(port,()=>{
    console.log(`server is running at http://localhost:${port}`)
})