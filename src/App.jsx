import { useState } from "react"
import parrot from "./assets/parrot.png"
import frFlag from "./assets/fr-flag.png"
import spFlag from "./assets/sp-flag.png"
import jpFlag from "./assets/jpn-flag.png"

export default function App() {
  const [translation, setTranslation] = useState("")

  async function handelSubmit(e){
    e.preventDefault()
    
    const form = e.target
    const formData = new FormData(form)

    console.log(e.target.language.value)

    const res = await fetch ("/api/test", {
      method:"POST",
      headers:{ "Content-Type": "application/json" },
      body:JSON.stringify({ userPrompt: formData.get("text"), language: formData.get("language") }),
    })
    
    const data = await res.json()
    console.log(data)

    setTranslation(data.translation)
    form.reset()
  }
  
  function handelStartOver() {
    setTranslation("")

  }

  return (
    <>
      <header>
            <img className="parrot-img" src={parrot} alt="parrot" />
            <div>
              <h1>Pollygot</h1>
              <p>Vertaal je tekst naar een andere taal</p>
            </div>
        
      </header>
   

      <main>
        <form onSubmit={handelSubmit}>

          <h3>Text to translate</h3>
          <textarea className="input-el" name="text" type="text" placeholder="How are you?"/>
          
          {!translation ? 
            <section className="select-lan-container">

          <h3>Select language</h3>

          <div>
             <input type="radio" id="frenceh" value="french" name="language"/>
              <label htmlFor="frenceh">French <img src={frFlag} alt="French flag"/></label>
          </div>
         
          <div>
               <input type="radio" id="spanish" value="spanish" name="language"/>
                <label htmlFor="spanish">Spanish <img src={spFlag} alt="Spanish flag"/></label>
          </div>
         
          <div>
                <input type="radio" id="japanese" value="japanese" name="language"/>
                <label htmlFor="japanese">Japanese <img src={jpFlag} alt="Japanese flag"/></label>
          </div>

          </section> :
          <>
          <h3>Your translation</h3>
          <textarea className="input-el" disabled>{translation}</textarea>
          </>
          }

          {!translation ?
              <button key="submit">Translate</button> :
              <button key="button" onClick={handelStartOver}>Start Over</button>
          }
          
        </form>
      </main>
      </>
  )
  }










// import { useState } from "react"

// export default function App() {
//   const [translation, setTranslation] = useState("")

//   async function handelSubmit(e) {
//     e.preventDefault()
//     const form = e.target
//     const formData = new FormData(form)

//     const res = await fetch("/api/test", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ userPrompt: formData.get("text") }),
//     })
//     const data = await res.json()
//     console.log(data)

//     setTranslation(data.translation)
//     form.reset()
//   }

//   return (
//     <>
//       <h1>Pollygot</h1>

//       <section>
//         <form onSubmit={handelSubmit}>
//           <input name="text" type="text" />
//           <button type="submit">Vertalen</button>
//         </form>

//         <p>{translation}</p>
//       </section>
//     </>
//   )
// }