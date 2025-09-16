import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const Cards1 = () => {
  const cardData = [
    {
      title: "Total Orders",
      value: 862,
      timestamp: 1754476592000
    },
    {
      title: "Ordered Items This Week",
      value: 156,
      timestamp: 1754641532000
    },
    {
      title: "Return Orders",
      value: 12,
      timestamp: 1754562992000
    },
    {
      title: "Fulfilled Orders This Week",
      value: 124,
      timestamp: 1754627132000
    }
  ]

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Cards 1</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cardData.map((card, index) => (
          <Card key={index} className="bg-white shadow-sm border border-gray-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {card.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {card.value.toLocaleString()}
              </div>
              <div className="text-xs text-gray-500">
                {formatTimestamp(card.timestamp)}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default Cards1
