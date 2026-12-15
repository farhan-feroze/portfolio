export function ProjectLinks({ liveUrl }: { liveUrl: string | null }) {
  return (
    <div className="links">
      {liveUrl ? (
        <a className="button" href={liveUrl} target="_blank" rel="noreferrer">Live demo</a>
      ) : (
        <span className="button button-pending">Live link coming</span>
      )}
    </div>
  )
}
