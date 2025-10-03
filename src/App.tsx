import { Route, Routes } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import NavBar from './components/NavBar'

const Home = lazy(() => import("./page/Home"))
const About = lazy(() => import("./page/About"))
const List = lazy(() => import("./page/List"))

function App() {

  return (
    <>
      <NavBar/>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route  path={'/'} element=<Home/> />
          <Route  path={'/about'} element=<About/> />
          <Route  path={'/list'} element=<List/> />
        </Routes>
      </Suspense>
    </>
  )
}

export default App
