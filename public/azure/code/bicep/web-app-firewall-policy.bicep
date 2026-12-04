@description('Full resource ID of the existing Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies resource.')
param resourceId string

output name string = reference(resourceId, '2026-05-01', 'Full').name
