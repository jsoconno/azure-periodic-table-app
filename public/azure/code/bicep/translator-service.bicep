param name string
param location string = resourceGroup().location
param skuName string

resource account 'Microsoft.CognitiveServices/accounts@2026-11-01' = {
  name: name
  location: location
  kind: 'TextTranslation'
  sku: {
    name: skuName
  }
  properties: {}
}
