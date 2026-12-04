param administratorUpn string
param location string
param name string

resource example 'Microsoft.Fabric/capacities@2023-11-01' = {
  name: name
  location: location
  sku: {
    name: 'F2'
    tier: 'Fabric'
  }
  properties: {
    administration: {
      members: [
        administratorUpn
      ]
    }
  }
}
