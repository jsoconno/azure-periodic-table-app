param name string
@description('Slash-separated names of the parent resources in this resource group.')
param parentName string

resource example 'Microsoft.Cdn/profiles/afdEndpoints@2026-10-01' = {
  name: '${parentName}/${name}'
  location: 'global'
  properties: {
    enabledState: 'Enabled'
  }
}
