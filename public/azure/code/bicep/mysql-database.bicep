param name string
@description('Slash-separated names of the parent resources in this resource group.')
param parentName string

resource example 'Microsoft.DBforMySQL/flexibleServers/databases@2023-12-30' = {
  name: '${parentName}/${name}'
  properties: {
    charset: 'utf8mb4'
    collation: 'utf8mb4_unicode_ci'
  }
}
