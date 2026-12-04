@description('Full resource ID of the existing Microsoft.Kusto/clusters/databases resource.')
param resourceId string

output name string = reference(resourceId, '2025-02-14', 'Full').name
