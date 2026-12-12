export default function SectionLabel({ number, children }) {
  return <div className="section-label"><span>{number}</span><i/><b>{children}</b></div>
}