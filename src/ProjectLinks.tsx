type Props = { liveUrl: string | null; codeUrl: string | null }

export function ProjectLinks({ liveUrl, codeUrl }: Props) {
  return (
    <div className="links">
      {liveUrl ? (
        <a className="button" href={liveUrl} target="_blank" rel="noreferrer">Live demo</a>
      ) : (
        <span className="button button-pending">Live link coming</span>
      )}
      {codeUrl && <a className="button button-outline" href={codeUrl} target="_blank" rel="noreferrer">Code</a>}
    </div>
  )
}
