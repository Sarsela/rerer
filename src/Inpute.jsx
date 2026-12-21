import './Inpute.css'
function Inpute({ value, onChange, placeholder, style }) {
  return (
    <input
      className="input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={style}
    />
  )
}
export default Inpute