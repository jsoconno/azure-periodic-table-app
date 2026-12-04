param location string
param name string
param windowStart string

resource example 'Microsoft.Maintenance/maintenanceConfigurations@2023-04-01' = {
  name: name
  location: location
  properties: {
    maintenanceScope: 'SQLDB'
    visibility: 'Custom'
    maintenanceWindow: {
      startDateTime: windowStart
      duration: '05:00'
      timeZone: 'UTC'
      recurEvery: 'Week Saturday'
    }
  }
}
