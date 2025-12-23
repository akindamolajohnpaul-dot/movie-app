import { useEffect, useState } from 'react'
import _ from "lodash"
import MovieCard from './MovieCard'
import './MovieList.css'

const MovieList = ({type,title, emoji}) => {
  const [movies, setMovies] = useState([])
  const [filterMovies, setfilterMovies] = useState([])
  const [minRating, setMinRating] = useState(0)

  const [Sort, SetSort] = useState({
    by: "default",
    order: "asc"
  })

  useEffect(() => {
    fetchMovies()
  }, [])

  useEffect(() => {
    if (Sort.by !== "default") {
      const sortedMovies = _.orderBy(
        [...filterMovies],
        [Sort.by],
        [Sort.order]
      )
      setfilterMovies(sortedMovies)
    }
  }, [Sort])

  const fetchMovies = async () => {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${type}?api_key=db23802a674a32eb32e194a26ca98732`
    )
    const data = await response.json()
    setMovies(data.results)
    setfilterMovies(data.results)
  }

  const handleFilter = (rate) => {
    if (rate === minRating) {
      setMinRating(0)
      setfilterMovies(movies)
    } else {
      setMinRating(rate)
      const filtered = movies.filter(
        movie => movie.vote_average >= rate
      )
      setfilterMovies(filtered)
    }
  }

  const handleSort = (e) => {
    const { name, value } = e.target
    SetSort(prev => ({ ...prev, [name]: value }))
  }

  return (
    <section className='movie_list' id={type}>
      <header className='align_center movie_list_header'>
        <h2 className='align_center movie_list_heading'>
          {title}{""} <img src={emoji} alt={`${emoji}`} className='navbar_emoji' />
        </h2>

        <div className='align_center movie_list_fs'>
          <ul className='align_center movie_filter'>
            <li onClick={() => handleFilter(8)}>8+ star &nbsp;</li>
            <li onClick={() => handleFilter(7)}>7+ star &nbsp;</li>
            <li onClick={() => handleFilter(6)}>6+ star &nbsp;</li>
          </ul>

          <select name="by" onChange={handleSort} value={Sort.by}>
            <option value="default">Sort By</option>
            <option value="release_date">Date</option>
            <option value="vote_average">Rating</option>
          </select>

          <select name="order" onChange={handleSort} value={Sort.order}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </header>

      <div className='movie_cards'>
        {filterMovies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  )
}

export default MovieList
