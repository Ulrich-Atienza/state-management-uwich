import { useState } from 'react'
import './App.css'

function App() {
  const [Hidden, setHidden] = useState(true)
  const onClick = () => setHidden(!Hidden)

  return (
    <>
      <section id="center">        
        <div>
          <h1>STUDENT INFORMATION</h1>          
        </div>
        <button
          className="counter"
          onClick={onClick}
        >
          {Hidden ? 'Show ': 'Hide '}
           Student Info
        </button>
        {!Hidden ? <Text /> : null}                
      </section>
      
      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}
const Text = () => 
      <div>
        <text>Ulrich Allister R. Atienza</text><br></br>
        <text>IT ELECTIVE 3</text><br></br>
        <text>Information Technology</text><br></br>
        <text>1944-24</text><br></br>
      </div>;
export default App
