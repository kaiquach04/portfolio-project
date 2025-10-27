import { useState } from 'react'
import './App.css'
import SplitText from './assets/SplitText.jsx'
import Magnet from './assets/Magnet.jsx'
function App() {
  const [count, setCount] = useState(0)
  document.title = 'Kai Q - Portfolio'
  return (
    <>
      {/* <SplitText
        tag='h1'
        text="Hello!!"
        className="text-2xl font-semibold text-center"
        delay={100}
        duration={1.5}
        ease="bounce.out"
        splitType="words"
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
        rootMargin="-100px"
        textAlign="center"
        /> */}
      <Magnet padding={50} disable={false} magnetStrength={2}>
        <button class="large-button-trans">Click Here</button>
      </Magnet>
    </>
  )
}

export default App
