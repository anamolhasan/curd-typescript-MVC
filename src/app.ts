import express, { Request, Response } from 'express'
import itemsRoutes from './routes/itemRoutes'

const app = express()


// middleware
app.use(express.json())

// Routes
app.use('/api/items', itemsRoutes)


app.get('/',  (req:Request, res:Response) => {
    res.send('<h1>Backend Server running....</h1>')
})

export default app;