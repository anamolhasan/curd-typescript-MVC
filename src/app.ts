import express, { Request, Response } from 'express'

const app = express()


// middleware
app.use(express.json())

// Routes


app.get('/',  (req:Request, res:Response) => {
    res.send('Backend Server running....')
})

export default app;