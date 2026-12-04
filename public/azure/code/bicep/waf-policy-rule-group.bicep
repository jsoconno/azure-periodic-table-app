@description('Full resource ID of the existing Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies resource.')
param resourceId string

output managedRuleSets array = reference(resourceId, '2026-05-01', 'Full').properties.managedRules.managedRuleSets
