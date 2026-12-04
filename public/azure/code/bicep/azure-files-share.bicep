param name string
@description('Slash-separated names of the parent resources in this resource group.')
param parentName string

resource example 'Microsoft.Storage/storageAccounts/fileServices/shares@2026-09-01' = {
  name: '${parentName}/${name}'
  properties: {
    enabledProtocols: 'SMB'
    shareQuota: 100
  }
}
