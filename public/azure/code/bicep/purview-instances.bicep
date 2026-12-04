@description('Full resource ID of the existing Microsoft.Purview/accounts resource.')
param resourceId string

output name string = reference(resourceId, '2021-12-01', 'Full').name
