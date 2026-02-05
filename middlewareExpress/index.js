const express=require('express')
// const cookieParser=require('cookie-parser')
const app=express()
const port=5000

const middleware=(req,res,next)=>{
console.log('middleware function')
req.currentTime=new Date(Date.now())
//  console.log('Request URL:', req.originalUrl)
//  console.log('Request Type:', req.method)
//   console.log('Time:', Date.now())
next()
}


app.use(middleware)
// app.use(cookieParser())

app.get('/',(req,res)=>{
    console.log('I am home' + req.currentTime)
    res.send('This is home route' )
})

app.get('/about',(req,res)=>{
    console.log('I am about' + req.currentTime)
    res.send('This is About route')
})

app.use((req,res,next)=>{
    res.send('404 bad url request!'),res.status(404)
})

app.use((err,req,res,next)=>{
 
    res.status(500).send('Something broke!')
})

app.listen(port,()=>{
    console.log(`Server is running succesfully at http://localhost:${port}`)
})