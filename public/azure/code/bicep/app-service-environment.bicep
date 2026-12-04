@description('Full resource ID of the existing Microsoft.Web/hostingEnvironments resource.')
param resourceId string

output name string = reference(resourceId, '2025-03-01', 'Full').name
