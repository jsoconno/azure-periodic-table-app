param name string
param namespaceName string

resource eventNamespace 'Microsoft.EventHub/namespaces@2026-01-01' existing = {
  name: namespaceName
}

resource example 'Microsoft.EventHub/namespaces/eventhubs@2026-01-01' = {
  name: name
  parent: eventNamespace
  properties: {
    partitionCount: 2
    retentionDescription: {
      cleanupPolicy: 'Delete'
      retentionTimeInHours: 24
    }
  }
}
