const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-lg shadow-md p-5 border border-gray-200 ${className}`}>
    {children}
  </div>
)
export default Card