import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="app">
      <main className="hero">
        <h1>L Xuexi</h1>

        <p className="tagline">
          Knowledge isn't memorized.
          <br />
          It's understood.
        </p>

        <Link to="/library" className="enter-btn">
          Enter the Library
        </Link>

        <p className="version">
          Version 0.1 Alpha • Genesis
        </p>
      </main>
    </div>
  )
}

export default Home