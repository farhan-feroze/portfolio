type Props = { liveUrl: string | null; codeUrl: string }

export function ProjectLinks({ liveUrl, codeUrl }: Props) {
  return (
    <div className="links">
      {liveUrl ? (
        <a className="button" href={liveUrl}>Live demo</a>
      ) : (
        <span className="button button-pending">Live link coming</span>
      )}
      <a className="button button-outline" href={codeUrl}>Code</a>
    </div>
  )
}
