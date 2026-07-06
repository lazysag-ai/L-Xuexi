import SubjectCard from '../components/SubjectCard'

function Library() {
  return (
    <div className="app">
      <main className="hero">

        <h1>📚 L Xuexi Library</h1>

        <p className="tagline">
          Choose a world to begin learning.
        </p>

        <div className="subjects">

          <SubjectCard
            emoji="⚖️"
            title="Philippine Law"
            description="Constitution, Criminal Law, Civil Law and more."
          />

          <SubjectCard
            emoji="🧠"
            title="Psychology"
            description="Human behavior, cognition and memory."
          />

          <SubjectCard
            emoji="🏕️"
            title="Survival"
            description="First aid, navigation and disaster preparedness."
          />

          <SubjectCard
            emoji="🌍"
            title="Geography"
            description="Countries, capitals, rivers and maps."
          />

        </div>

      </main>
    </div>
  )
}

export default Library