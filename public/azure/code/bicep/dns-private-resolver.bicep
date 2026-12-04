param location string
param name string
param virtualNetworkId string

resource example 'Microsoft.Network/dnsResolvers@2025-05-01' = {
  name: name
  location: location
  properties: {
    virtualNetwork: {
      id: virtualNetworkId
    }
  }
}
