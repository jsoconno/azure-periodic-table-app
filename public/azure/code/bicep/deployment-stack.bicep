@description('Full resource ID of the existing Microsoft.Resources/deploymentStacks resource.')
param resourceId string

output resourceName string = reference(resourceId, '2025-07-01', 'Full').name
