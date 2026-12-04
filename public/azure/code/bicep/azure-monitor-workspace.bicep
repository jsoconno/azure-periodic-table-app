param location string
param name string

resource example 'Microsoft.Monitor/accounts@2025-10-03' = {
  name: name
  location: location
  properties: {}
}
