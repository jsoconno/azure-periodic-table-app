@minLength(1)
@maxLength(32)
param name string

@description('Azure region of the existing Container Apps environment.')
param location string
param environmentId string

resource sandboxGroup 'Microsoft.App/sandboxGroups@2026-07-01' = {
  name: name
  location: location
  properties: {
    environmentId: environmentId
  }
}
