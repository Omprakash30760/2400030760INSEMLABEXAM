import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav style={{
      backgroundColor: '#eee',
      padding: '10px',
      display: 'flex',
      gap: '15px'
    }}>
      <Link to="/">Home</Link>
      <Link to="/courses">Courses</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  )
}

export default Navbar
