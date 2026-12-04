@description('Full resource ID of the existing Microsoft.Security/pricings resource.')
param resourceId string

output resourceName string = reference(resourceId, '2026-07-01', 'Full').name
