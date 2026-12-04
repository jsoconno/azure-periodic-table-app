param name string
@description('Slash-separated names of the parent resources in this resource group.')
param parentName string

resource example 'Microsoft.DocumentDB/databaseAccounts/sqlDatabases@2026-03-15' = {
  name: '${parentName}/${name}'
  properties: {
    resource: {
      id: name
    }
  }
}
