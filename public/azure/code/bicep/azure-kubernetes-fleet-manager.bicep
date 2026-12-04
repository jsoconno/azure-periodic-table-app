param location string
param name string

resource example 'Microsoft.ContainerService/fleets@2026-11-01' = {
  name: name
  location: location
  properties: {}
}
