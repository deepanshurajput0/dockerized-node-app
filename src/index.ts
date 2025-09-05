import express,{ type Application, type Request, type Response} from 'express'

const app:Application = express()

const PORT = 8000

app.get('/user',(req:Request,res:Response)=>{
   res.json({
    name:"deepanshu",
    role:"Software Developer"
   })
})


app.listen(PORT,()=>{
    console.log(`Server is running on Port ${PORT}`)
})


export default app