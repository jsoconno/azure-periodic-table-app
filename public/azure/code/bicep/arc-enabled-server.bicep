@description('Full resource ID of the existing Microsoft.HybridCompute/machines resource.')
param resourceId string

output name string = reference(resourceId, '2026-09-01', 'Full').name
