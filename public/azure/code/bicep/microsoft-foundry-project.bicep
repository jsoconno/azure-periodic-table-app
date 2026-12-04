param location string
param name string
@description('Slash-separated names of the parent resources in this resource group.')
param parentName string

resource example 'Microsoft.CognitiveServices/accounts/projects@2026-11-01' = {
  name: '${parentName}/${name}'
  location: location
  identity: {
    type: 'SystemAssigned'
  }
  properties: {
    displayName: name
  }
}
