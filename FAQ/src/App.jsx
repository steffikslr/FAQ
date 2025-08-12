import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import data from './assets/faq.json'

function Question({question, answer}){
  const [selected, setSelected] = useState(false);

  return (
    <div className='question-card'>
      <div className='faq'>
        <h2>{question}</h2>
        <p>{selected ? answer: ""}</p>
      </div>
      <button onClick={()=> setSelected(!selected)}>
        {!selected ? "+" : "-"}
      </button>
    </div>
  )
}

function App() {
  
  return (
    <div className='container'>
      <h1>FAQ</h1>
      <div className='faq-container'>
        {data.map((element) => (
          <Question question={element.question} answer={element.answer} key={element.id}/>
        ))}
      </div>

    </div>
        
  )
}

export default App

