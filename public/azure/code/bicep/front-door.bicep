@description('Full resource ID of the existing Microsoft.Network/frontDoors resource.')
param resourceId string

output name string = reference(resourceId, '2026-04-01', 'Full').name
