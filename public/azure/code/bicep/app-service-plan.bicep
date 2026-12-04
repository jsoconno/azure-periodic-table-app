resource symbolicname 'Microsoft.Web/serverfarms@2025-03-01' = {
  extendedLocation: {
    name: 'string'
  }
  identity: {
    type: 'string'
    userAssignedIdentities: {
      {customized property}: {}
    }
  }
  kind: 'string'
  location: 'string'
  name: 'string'
  properties: {
    asyncScalingEnabled: bool
    elasticScaleEnabled: bool
    freeOfferExpirationTime: 'string'
    hostingEnvironmentProfile: {
      id: 'string'
    }
    hyperV: bool
    installScripts: [
      {
        name: 'string'
        source: {
          sourceUri: 'string'
          type: 'string'
        }
      }
    ]
    isCustomMode: bool
    isSpot: bool
    isXenon: bool
    kubeEnvironmentProfile: {
      id: 'string'
    }
    maximumElasticWorkerCount: int
    network: {
      virtualNetworkSubnetId: 'string'
    }
    perSiteScaling: bool
    planDefaultIdentity: {
      identityType: 'string'
      userAssignedIdentityResourceId: 'string'
    }
    rdpEnabled: bool
    registryAdapters: [
      {
        keyVaultSecretReference: {
          referenceStatus: 'string'
          secretUri: 'string'
        }
        registryKey: 'string'
        type: 'string'
      }
    ]
    reserved: bool
    spotExpirationTime: 'string'
    storageMounts: [
      {
        credentialsKeyVaultReference: {
          referenceStatus: 'string'
          secretUri: 'string'
        }
        destinationPath: 'string'
        name: 'string'
        source: 'string'
        type: 'string'
      }
    ]
    targetWorkerCount: int
    targetWorkerSizeId: int
    workerTierName: 'string'
    zoneRedundant: bool
  }
  sku: {
    capabilities: [
      {
        name: 'string'
        reason: 'string'
        value: 'string'
      }
    ]
    capacity: int
    family: 'string'
    locations: [
      'string'
    ]
    name: 'string'
    size: 'string'
    skuCapacity: {
      default: int
      elasticMaximum: int
      maximum: int
      minimum: int
      scaleType: 'string'
    }
    tier: 'string'
  }
  tags: {
    {customized property}: 'string'
  }
}
