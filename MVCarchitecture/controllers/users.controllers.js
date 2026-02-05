const path=require('path')
const users=require('../Models/users.model')
exports.getUsers=(req,res)=>{
    res.sendFile(path.join(__dirname+"/../views/index.html"))
}

exports.saveUsers=(req,res)=>{
    const name=req.body.name
    const age=Number(req.body.age)
    const user={
        name,
        age
    }
users.push(user)
res.status(201).json({
    success:true,
    users,
})
// res.send(users)
}