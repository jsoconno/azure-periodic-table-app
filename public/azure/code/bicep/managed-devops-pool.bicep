@description('Full resource ID of the existing Microsoft.DevOpsInfrastructure/pools resource.')
param resourceId string

output resourceName string = reference(resourceId, '2026-06-02', 'Full').name
