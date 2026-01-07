import express from 'express'
import cors from 'cors'
const app = express();

app.use(cors('*'));

app.get('' , ( req , res) => {
        res.status(200).json({
            data : "Hello from server2"
        })
})

app.listen(3001 , () => {
    console.log("The server2 is Listen on 3001")
})