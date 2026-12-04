param administratorLogin string
@secure()
param administratorPassword string
param location string
param name string

resource example 'Microsoft.DBforMySQL/flexibleServers@2024-12-30' = {
  name: name
  location: location
  sku: {
    name: 'Standard_B1ms'
    tier: 'Burstable'
  }
  properties: {
    version: '8.0.21'
    administratorLogin: administratorLogin
    administratorLoginPassword: administratorPassword
    storage: {
      storageSizeGB: 32
    }
    network: {
      publicNetworkAccess: 'Disabled'
    }
  }
}
