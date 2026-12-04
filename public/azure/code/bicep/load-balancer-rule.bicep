@description('Full resource ID of the existing Microsoft.Network/loadBalancers resource.')
param resourceId string

output loadBalancingRules array = reference(resourceId, '2026-05-01', 'Full').properties.loadBalancingRules
