param actionGroupId string
param name string
param virtualMachineId string

resource example 'Microsoft.Insights/metricAlerts@2026-01-01' = {
  name: name
  location: 'global'
  properties: {
    description: 'Alert on sustained high CPU for one VM.'
    severity: 2
    enabled: true
    scopes: [
      virtualMachineId
    ]
    evaluationFrequency: 'PT5M'
    windowSize: 'PT15M'
    criteria: {
      'odata.type': 'Microsoft.Azure.Monitor.SingleResourceMultipleMetricCriteria'
      allOf: [
        {
          criterionType: 'StaticThresholdCriterion'
          name: 'highCpu'
          metricNamespace: 'Microsoft.Compute/virtualMachines'
          metricName: 'Percentage CPU'
          operator: 'GreaterThan'
          threshold: 90
          timeAggregation: 'Average'
        }
      ]
    }
    actions: [
      {
        actionGroupId: actionGroupId
      }
    ]
  }
}
