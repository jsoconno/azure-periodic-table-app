param location string
param name string

resource example 'Microsoft.Migrate/migrateProjects@2023-01-01' = {
  name: name
  location: location
  properties: {}
}
