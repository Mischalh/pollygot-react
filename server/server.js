import "dotenv/config"
import express from "express"
import OpenAI from "openai"
import path from "path"

const app = express()
app.use(express.json())

const openai = new OpenAI({
  apiKey: process.env.AI_KEY
})



app.post("/api/test", async (req, res) => {
  const { userPrompt, language } = req.body

  const message = [
    {
    role: "system",
    content: `
   Je bent een vertaler. Vertaal de input naar het ${language}. Geef alleen de vertaling terug.
    `,
    }
]

  try {
    const response = await openai.chat.completions.create({
        model: process.env.AI_MODEL,
        messages:[...message, {
            role:"user",
            content: userPrompt,
        }],
    })

    const translate = response.choices[0].message.content
    res.json({ translation: translate })
  }
  catch(err){
    console.log(err)
    res.status(500).json({error: err.message})
  }
})

app.use(express.static(path.join(import.meta.dirname, "../dist")))

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server draait op http://localhost:${PORT}`)
})

