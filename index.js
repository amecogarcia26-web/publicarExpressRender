import express from "express"
import cors from "cors"

const app = express()
app.use(cors())
app.use(express.json())

const recetas = [
  {
    id: 1,
    nombre: "Tacos al pastor",
    ingredientes: ["tortilla", "cerdo", "piña", "cebolla", "cilantro"],
    tiempoMinutos: 30,
  },
  {
    id: 2,
    nombre: "Ensalada de quinoa",
    ingredientes: ["quinoa", "tomate", "aguacate", "pepino", "limón"],
    tiempoMinutos: 20,
  },
  {
    id: 3,
    nombre: "Pasta con pesto",
    ingredientes: ["pasta", "albahaca", "piñones", "parmesano", "ajo"],
    tiempoMinutos: 25,
  },
]

app.get("/recetas", (req, res) => {
  res.json(recetas)
})

app.get("/recetas/:id", (req, res) => {
  const id = Number(req.params.id)
  const receta = recetas.find((item) => item.id === id)

  if (!receta) {
    return res.status(404).json({ error: "Receta no encontrada" })
  }

  res.json(receta)
})



// NUEVA RUTA: Añadir una receta
app.post("/recetas", (req, res) => {
  const { nombre, ingredientes, tiempoMinutos } = req.body

  // Validación de campos obligatorios
  if (!nombre || !ingredientes || !tiempoMinutos) {
    return res.status(400).json({ error: "Faltan campos obligatorios (nombre, ingredientes, tiempoMinutos)" })
  }

  // Crear la nueva receta con ID autoincremental
  const nuevaReceta = {
    id: recetas.length > 0 ? recetas[recetas.length - 1].id + 1 : 1,
    nombre,
    ingredientes,
    tiempoMinutos: Number(tiempoMinutos)
  }

  // Guardar en el array en memoria
  recetas.push(nuevaReceta)

  // Responder con la receta creada y estatus 201 (Created)
  res.status(201).json(nuevaReceta)
})



const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`API de recetas activa en http://localhost:${PORT}`)
})