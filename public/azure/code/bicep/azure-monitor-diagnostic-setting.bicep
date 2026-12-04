@description('Full resource ID of the existing Microsoft.Insights/diagnosticSettings resource.')
param resourceId string

output resourceName string = reference(resourceId, '2016-09-01', 'Full').name
