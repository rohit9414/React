
import { createRoot } from 'react-dom/client'// note reactRoot is imported in main.jsx file only 
import './index.css'
import App from './App.jsx'
import { Rohit,Mohit } from './App.jsx'

createRoot(document.getElementById('root')).render(
  
   <>
   <App></App>
   <Mohit></Mohit>
   <Rohit></Rohit>
   </>
  
)
