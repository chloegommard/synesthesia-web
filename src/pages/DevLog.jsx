import { Link } from "react-router-dom"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import content from "../content/Content.md?raw"

export default function DevLog() {
  return (
    <div className="devlog">
      <div className="devlog-container">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            img: ({ node, ...props }) => (
              <img {...props} className="devlog-image" />
            ),
            video: ({ node, ...props }) => (
              <video {...props} className="devlog-video" controls />
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </div>

      <Link to="/" className="button back">
        ← Back
      </Link>
    </div>
  )
}
