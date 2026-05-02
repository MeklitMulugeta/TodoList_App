const Section = ({ title, children, titleAlign = 'left' }) => (
  <div className="section-spacing">
    <div className="flex items-center gap-3 mb-3" style={{ justifyContent: titleAlign === 'center' ? 'center' : 'flex-start' }}>
      <h2 className="text-lg font-bold" style={{ color: 'white', textAlign: titleAlign }}>{title}</h2>
    </div>
    <div className="section-body">{children}</div>
  </div>
)
export default Section
