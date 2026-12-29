import { BrowserRouter, Routes, Route } from "react-router"

import './App.css'

import Sidebar from "./components/sidebar/Sidebar"
import Lancamentos from "./pages/lancamentos/Lancamentos"
import Pendencias from "./pages/pendencias/Pendencias"

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/lancamentos" element={<Lancamentos />} />
            <Route path="/pendencias" element={<Pendencias />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}