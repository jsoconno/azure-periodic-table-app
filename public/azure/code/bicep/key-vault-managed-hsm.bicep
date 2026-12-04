param administratorObjectId string
param location string
param name string
param tenantId string

resource example 'Microsoft.KeyVault/managedHSMs@2026-05-15' = {
  name: name
  location: location
  sku: {
    family: 'B'
    name: 'Standard_B1'
  }
  properties: {
    tenantId: tenantId
    initialAdminObjectIds: [
      administratorObjectId
    ]
    enablePurgeProtection: true
    softDeleteRetentionInDays: 90
  }
}
