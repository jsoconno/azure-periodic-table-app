param name string
@description('Slash-separated names of the parent resources in this resource group.')
param parentName string

resource example 'Microsoft.Storage/storageAccounts/blobServices/containers@2026-09-01' = {
  name: '${parentName}/${name}'
  properties: {
    publicAccess: 'None'
  }
}
