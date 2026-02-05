const express=require('express')
const userRouter=require('./routes/users')
const productsRouter=require('./routes/products')
const app=express()
const port=5000

app.use(express.urlencoded({extended:true}))
app.use(userRouter)
app.use(productsRouter)



app.use((req,res,next)=>{
    res.status(404).json({
        massage:"bad url request!"
    })
})

app.listen(port,()=>{
    console.log(`Server is running succesfully at http://localhost:${port}`)
})