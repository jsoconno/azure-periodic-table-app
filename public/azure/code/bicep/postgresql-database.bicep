param name string
@description('Slash-separated names of the parent resources in this resource group.')
param parentName string

resource example 'Microsoft.DBforPostgreSQL/flexibleServers/databases@2024-08-01' = {
  name: '${parentName}/${name}'
  properties: {
    charset: 'UTF8'
    collation: 'en_US.utf8'
  }
}
