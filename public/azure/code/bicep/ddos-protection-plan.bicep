param location string
param name string

resource example 'Microsoft.Network/ddosProtectionPlans@2026-05-01' = {
  name: name
  location: location
  properties: {}
}
