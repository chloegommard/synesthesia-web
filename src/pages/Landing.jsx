import { Link } from "react-router-dom"

export default function Landing() {
  return (
    <div className="landing">
      <h1 className="title">Synesthesia Project</h1>
      <Link to="/dev-log" className="button">
        Enter Dev Log
      </Link>
    </div>
  )
}
