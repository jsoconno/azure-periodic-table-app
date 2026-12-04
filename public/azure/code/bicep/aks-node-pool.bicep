param name string
param vmSize string
@description('Slash-separated names of the parent resources in this resource group.')
param parentName string

resource example 'Microsoft.ContainerService/managedClusters/agentPools@2026-09-01' = {
  name: '${parentName}/${name}'
  properties: {
    mode: 'User'
    count: 1
    vmSize: vmSize
    osType: 'Linux'
  }
}
