import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'

function Layout() {
  return <div className="min-h-screen bg-skywash font-sans text-slate-700"><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/apie-mus" element={<About/>}/><Route path="/galerija" element={<Gallery/>}/><Route path="/kontaktai" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></main><Footer/></div>
}

export default function App() { return <BrowserRouter><Layout/></BrowserRouter> }
