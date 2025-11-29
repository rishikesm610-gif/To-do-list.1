import express from "express"
import path from "path"


const app=express()
const publicpath= path.resolve('public')
app.use(express.static(publicpath));
app.set('view engine', 'ejs')
app.get("/",(req,resp)=>{
 resp.render('list')
})
app.get("/add",(req,resp)=>{
 resp.render('add')
})
app.get("/update",(req,resp)=>{
 resp.render('update')
})

app.listen(3600)