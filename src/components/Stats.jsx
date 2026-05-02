import Card from './Card'

const Stats = ({ total, completed, active, categoryBreakdown }) => (
  <Card>
    <div className="flex flex-col md:flex-row gap-6">
      <div className="flex-1">
        <h3 className="font-bold text-lg mb-3">Task Summary</h3>
        <div className="space-y-2">
          <p className="flex justify-between"><span>Total tasks:</span><span className="font-bold">{total}</span></p>
          <p className="flex justify-between"><span style={{ color: '#16a34a' }}>Completed:</span><span className="font-bold" style={{ color: '#16a34a' }}>{completed}</span></p>
          <p className="flex justify-between"><span style={{ color: '#ea580c' }}>Active:</span><span className="font-bold" style={{ color: '#ea580c' }}>{active}</span></p>
        </div>
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-lg mb-3">By Category</h3>
        <div className="space-y-1">
          {Object.entries(categoryBreakdown).map(([cat, count]) => (
            <p key={cat} className="flex justify-between text-sm"><span>{cat}:</span><span className="font-medium">{count}</span></p>
          ))}
        </div>
      </div>
    </div>
  </Card>
)
export default Stats