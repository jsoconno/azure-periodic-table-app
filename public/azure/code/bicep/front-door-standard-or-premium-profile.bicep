param name string

resource example 'Microsoft.Cdn/profiles@2026-10-01' = {
  name: name
  location: 'global'
  sku: {
    name: 'Standard_AzureFrontDoor'
  }
  properties: {}
}
