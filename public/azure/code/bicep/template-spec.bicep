param location string
param name string

resource example 'Microsoft.Resources/templateSpecs@2022-02-01' = {
  name: name
  location: location
  properties: {
    displayName: name
  }
}
