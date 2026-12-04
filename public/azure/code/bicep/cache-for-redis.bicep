@description('Full resource ID of the existing Microsoft.Cache/Redis resource.')
param resourceId string

output name string = reference(resourceId, '2024-11-01', 'Full').name
