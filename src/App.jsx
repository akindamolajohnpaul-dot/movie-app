import Navbar from './components/Navbar/Navbar'
import MovieList from './components/MovieList/MovieList'
import Fire from './assets/Fire.png'
import star from './assets/star.png'
import Party from './assets/party.jpg'

const App = () => {
  return (
    <div className="App">
      <Navbar/>
       <MovieList type="popular" title="Popular" emoji={Fire}/>
       <MovieList type="top_rated" title="Top Rated" emoji={star}/>
      <MovieList type="upcoming" title="Upcoming" emoji={Party}/>
    </div>
  )
}

export default App
