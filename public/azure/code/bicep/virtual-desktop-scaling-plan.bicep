param hostPoolId string
param location string
param name string

resource example 'Microsoft.DesktopVirtualization/scalingPlans@2026-04-16' = {
  name: name
  location: location
  properties: {
    hostPoolType: 'Pooled'
    timeZone: 'UTC'
    schedules: [
    ]
    hostPoolReferences: [
      {
        hostPoolArmPath: hostPoolId
        scalingPlanEnabled: false
      }
    ]
  }
}
