import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Components/Home'
import Tournament from './Components/Tournament'
import SignIn from './Components/SignIn'
import SignUp from './Components/SignUp'
import CreateTournament from './Components/CreateTournament'
import Rankings from './Components/Rankings'

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Leaderboard from './Components/Leaderboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
        <Home/>
        <Routes>
          <Route path="/tournament" element={<Tournament />} />
          <Route path='/leaderboard' element={<Leaderboard/>} />
          <Route path='/signin' element={<SignIn />} />
          <Route path='/signup' element={<SignUp />} />
          <Route path='/create-tournament' element={<CreateTournament />} />
          <Route path='/rankings' element={<Rankings />} />
        </Routes>
      
    </div>
  )
}

export default App
