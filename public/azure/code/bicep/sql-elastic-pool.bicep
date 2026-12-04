param location string
param name string
@description('Slash-separated names of the parent resources in this resource group.')
param parentName string

resource example 'Microsoft.Sql/servers/elasticPools@2025-01-01' = {
  name: '${parentName}/${name}'
  location: location
  sku: {
    name: 'StandardPool'
    tier: 'Standard'
    capacity: 50
  }
  properties: {}
}
