import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import UserContextProvider from './context/UserContextProvider'
import Login from './components/login';
import Profile from './components/profile';

function App() {
  const [count, setCount] = useState(0)

  return (
    <UserContextProvider>
      <h1> Mini Context React Api</h1>
      <Login/>
      <Profile/>
    </UserContextProvider>
  )
}

export default App
