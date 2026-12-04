resource symbolicname 'Microsoft.Network/routeTables/routes@2026-05-01' = {
  parent: resourceSymbolicName
  name: 'string'
  properties: {
    addressPrefix: 'string'
    nextHop: {
      nextHopIpAddresses: [
        'string'
      ]
    }
    nextHopIpAddress: 'string'
    nextHopType: 'string'
  }
}
