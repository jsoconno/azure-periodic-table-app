@description('Full resource ID of the existing Microsoft.Cdn/profiles/endpoints resource.')
param resourceId string

output name string = reference(resourceId, '2026-10-01', 'Full').name
