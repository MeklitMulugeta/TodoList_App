import Button from './Button'
import Card from './Card'

const FilterBar = ({ categories, selectedStatus, selectedCategory, onStatusChange, onCategoryChange }) => {
  const statusFilters = [
    { label: 'All', value: 'All' },
    { label: 'Active', value: 'Active' },
    { label: 'Completed', value: 'Completed' },
  ]
  return (
    <Card className="space-y-4">
      <div>
        <h3 className="font-semibold mb-2" style={{ color: '#4b5563' }}>Status</h3>
        <div className="flex flex-wrap gap-2">
          {statusFilters.map(filter => (
            <Button key={filter.value} variant={selectedStatus === filter.value ? 'primary' : 'secondary'} onClick={() => onStatusChange(filter.value)}>
              {filter.label}
            </Button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-semibold mb-2" style={{ color: '#4b5563' }}>Categories</h3>
        <div className="flex flex-wrap gap-2">
          <Button variant={selectedCategory === 'All' ? 'primary' : 'secondary'} onClick={() => onCategoryChange('All')}>All Categories</Button>
          {categories.map(cat => (
            <Button key={cat} variant={selectedCategory === cat ? 'primary' : 'secondary'} onClick={() => onCategoryChange(cat)}>
              {cat}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  )
}
export default FilterBar