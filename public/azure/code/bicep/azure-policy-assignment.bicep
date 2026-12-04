@description('Full resource ID of the existing Microsoft.Authorization/policyAssignments resource.')
param resourceId string

output resourceName string = reference(resourceId, '2026-07-01', 'Full').name
