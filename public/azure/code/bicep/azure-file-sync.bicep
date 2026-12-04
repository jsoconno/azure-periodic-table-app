param location string
param name string

resource example 'Microsoft.StorageSync/storageSyncServices@2025-12-01' = {
  name: name
  location: location
  properties: {}
}
