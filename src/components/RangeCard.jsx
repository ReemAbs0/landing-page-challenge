function RangeCard({ image, name }) {
  return (
    <div className="range-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
    </div>
  )
}

export default RangeCard
