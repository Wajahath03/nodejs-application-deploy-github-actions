
import express from 'express'

const app = express()
const port = process.env.PORT ?? 8080

app.get('/', (req, res) => {
    return res.json({ msg: 'Hello from the server' })
})

app.get('/health', (req, res) => {
    return res.json({ msg: 'Server is healthy' })
})

app.listen(port, () => {
    console.log(`Server is up and running on PORT ${port}`)
})