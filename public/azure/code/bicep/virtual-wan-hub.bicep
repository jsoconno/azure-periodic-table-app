param hubAddressPrefix string
param location string
param name string
param virtualWanId string

resource example 'Microsoft.Network/virtualHubs@2026-05-01' = {
  name: name
  location: location
  properties: {
    virtualWan: {
      id: virtualWanId
    }
    addressPrefix: hubAddressPrefix
  }
}
