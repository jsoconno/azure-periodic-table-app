@description('Full resource ID of the existing Microsoft.Network/serviceEndpointPolicies resource.')
param resourceId string

output name string = reference(resourceId, '2026-05-01', 'Full').name
