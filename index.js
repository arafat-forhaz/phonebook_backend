const express = require('express')
const morgan = require('morgan')
const app = express()
app.use(express.static('dist'))
app.use(express.json())
app.use(morgan(':method :url :status :res[content-length] - :response-time ms'))


let persons = [
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]


app.get('/info', (req, res) => {
  const now = new Date()

  res.send(`<p>Phonebook has info for ${persons.length} persons</p> <p>${now}</p>`)
})

app.get('/api/persons', (req, res) => {
    res.json(persons)
})

app.get('/api/persons/:id', (req, res) => {
    const id = req.params.id
    const person = persons.find(p => p.id == id)
    if (person) {
      res.send(person)
    } else {
      res.status(404).end()
    }
    
})

app.post('/api/persons', (req, res) => {
  const id = Math.floor(Math.random() * 10000)
  const newper = req.body
  newper.id = id.toString()
  if (persons.find(p => p.name === newper.name)) {
    res.status(404).send({error : "name must be unique"})
  } else if (!newper.name) {
    res.status(404).send({error : "no name given"})
  } else if (!newper.number) {
    res.status(404).send({error : "no number given"})
  } else {
    console.log(newper)
    res.json(newper)
  }
})

app.delete('/api/persons/:id', (req, res) => {
  const pid = req.params.id
  persons = persons.filter(p => p.id !== pid)
  res.send(204).end()
})


const PORT = 3001 || process.env.PORT 
app.listen(PORT, () => {
    console.log(`app running on port ${PORT}`)
})
