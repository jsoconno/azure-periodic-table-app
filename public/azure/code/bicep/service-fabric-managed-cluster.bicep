@description('Full resource ID of the existing Microsoft.ServiceFabric/managedClusters resource.')
param resourceId string

output name string = reference(resourceId, '2026-02-01', 'Full').name
