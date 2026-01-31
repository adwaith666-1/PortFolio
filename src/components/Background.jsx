import './Background.css'

export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg__glow" />
      <div className="bg__grid" />
      <div className="bg__blur bg__blur--1" />
      <div className="bg__blur bg__blur--2" />
      <div className="bg__blur bg__blur--3" />
    </div>
  )
}
