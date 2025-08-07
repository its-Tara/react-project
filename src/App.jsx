
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import About from './components/header/About.jsx'
import Exercise from './components/exercises/Exercise.jsx'
import Layout from './components/Layout.jsx'
import Home from './components/Home.jsx'
import Exercise6 from './components/exercises/exerciseSix/Exercise6.jsx'
import ContactMe from './components/ContactMe.jsx'
import MovieList from './components/movieList/MovieList.jsx'
import Shop from './components/exercises/shop/Shop.jsx'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home/>}/>
        
          <Route path='about' element={<About />} />
          <Route path='exercise' element={<Exercise />} />
          <Route path='exercise6' element={<Exercise6 />} />
          <Route path='contactme' element={<ContactMe />} />
          <Route path='movie' element={<MovieList />} />
          <Route path='shop' element={<Shop />} />

          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
