param location string
param name string
param storageAccountId string

resource example 'Microsoft.EventGrid/systemTopics@2025-02-15' = {
  name: name
  location: location
  properties: {
    source: storageAccountId
    topicType: 'Microsoft.Storage.StorageAccounts'
  }
}
