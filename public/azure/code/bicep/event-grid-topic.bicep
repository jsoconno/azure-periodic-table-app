param name string
param location string = resourceGroup().location

resource example 'Microsoft.EventGrid/topics@2025-02-15' = {
  name: name
  location: location
  properties: {
    inputSchema: 'EventGridSchema'
  }
}
