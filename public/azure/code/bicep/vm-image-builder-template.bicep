@description('Full resource ID of the existing Microsoft.VirtualMachineImages/imageTemplates resource.')
param resourceId string

output resourceName string = reference(resourceId, '2025-10-01', 'Full').name
