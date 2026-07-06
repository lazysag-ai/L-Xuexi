type SubjectCardProps = {
  emoji: string
  title: string
  description: string
}

function SubjectCard({
  emoji,
  title,
  description,
}: SubjectCardProps) {
  return (
    <div className="subject-card">
      <div className="subject-icon">{emoji}</div>

      <h2>{title}</h2>

      <p>{description}</p>
    </div>
  )
}

export default SubjectCard