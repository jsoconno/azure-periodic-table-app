param location string
param name string

resource example 'Microsoft.Insights/dataCollectionRules@2024-03-11' = {
  name: name
  location: location
  properties: {
    destinations: {
      azureMonitorMetrics: {
        name: 'metrics'
      }
    }
    dataFlows: [
      {
        streams: [
          'Microsoft-InsightsMetrics'
        ]
        destinations: [
          'metrics'
        ]
      }
    ]
  }
}
