import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Genres from './pages/Genres'
import GenreDetail from './pages/GenreDetail'
import Studio from './pages/Studio'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="genres" element={<Genres />} />
        <Route path="genres/:genreId" element={<GenreDetail />} />
        <Route path="studio" element={<Studio />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
