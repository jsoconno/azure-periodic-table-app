@description('Full resource ID of the existing Microsoft.VideoIndexer/accounts resource.')
param resourceId string

output name string = reference(resourceId, '2025-04-01', 'Full').name
