param location string
param name string

resource example 'Microsoft.EventGrid/namespaces@2025-02-15' = {
  name: name
  location: location
  sku: {
    name: 'Standard'
    capacity: 1
  }
  properties: {}
}
