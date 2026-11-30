import { Routes, Route } from "react-router-dom"
import Layout from './components/Layout'
import LandingPage from "./components/LandingPage/LandingPage"

const App = ()=>{
  return(
    <>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<LandingPage />} />
          <Route path="*" element={<p>Page not found</p>} />
        </Route>
      </Routes>
    </>
  )
}

export default App