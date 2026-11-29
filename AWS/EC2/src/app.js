import express from "express"
import morgan from "morgan"

const app=express()

app.use(morgan("dev"))

app.get("/health",(req,res)=>{
    res.status(200).json({
        message:"Server is healthy"
    })
})


app.get("/data",(req,res)=>{
    res.status(200).json({
        message:"Data is on V1 and uploaded on ec2"
    })
})


export default app