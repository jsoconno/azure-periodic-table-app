resource symbolicname 'Microsoft.Network/routeTables@2026-05-01' = {
  location: 'string'
  name: 'string'
  properties: {
    disableBgpRoutePropagation: bool
    disablePeeringRoute: 'string'
    routes: [
      {
        id: 'string'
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
    ]
  }
  tags: {
    {customized property}: 'string'
  }
}
