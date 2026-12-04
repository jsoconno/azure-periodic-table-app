@description('Full resource ID of the existing Microsoft.MachineLearningServices/workspaces resource.')
param resourceId string

output name string = reference(resourceId, '2026-09-01', 'Full').name
