@description('Full resource ID of the existing Microsoft.Authorization/roleAssignments resource.')
param resourceId string

output resourceName string = reference(resourceId, '2022-04-01', 'Full').name
