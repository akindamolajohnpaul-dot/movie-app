import './Navbar.css'
import Fire from '../../assets/Fire.png'
import Party from '../../assets/Party.jpg'
import star from '../../assets/star.png'

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1>MovieManiac</h1>
      <div className="navbar_links">
        <a href="#popular">
          Popular <img src={Fire} alt="fire emoji" className="navbar_emoji" />
        </a>
        <a href="#top_rated">
          Top Rated <img src={Party} alt="party emoji" className="navbar_emoji" />
        </a>
        <a href="#upcoming">
          Upcoming <img src={star} alt="star emoji" className="navbar_emoji" />
        </a>
      </div>
    </nav>
  )
}

export default Navbar