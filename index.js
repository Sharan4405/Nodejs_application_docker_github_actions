import express from 'express'

const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req,res) => {
    if(req){
    return res.json({ msg : "hello , sharan this side"})
    }else {
       return res.json({msg : "heyyy"})
    }
})

app.listen(PORT , () => {
    console.log("Server is running on port", PORT)
})