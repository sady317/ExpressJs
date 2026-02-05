const express = require('express')
const app = express()
const port = 4000

app.get("/products/:id([0-9]{4})", (req, res) => {
    res.send(`<h2>ID = ${req.params.id}</h2>`)
})
app.get("/products/:title([a-zA-Z]+)", (req, res) => {
    res.send(`<h2>Title = ${req.params.title}</h2>`)
})

app.use('*',(req,res)=>{
    res.status(404).send({
        "message":"not a valid message"
    })
})



app.listen(port, () => {
    console.log(`server is running successfully at http://localhost:${port}`)
})
