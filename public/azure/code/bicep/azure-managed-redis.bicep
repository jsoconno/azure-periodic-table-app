param location string
param name string

resource example 'Microsoft.Cache/redisEnterprise@2026-09-01' = {
  name: name
  location: location
  sku: {
    name: 'Balanced_B0'
  }
  properties: {
    minimumTlsVersion: '1.2'
  }
}
