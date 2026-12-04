resource symbolicname 'Microsoft.Compute/galleries@2026-03-03' = {
  identity: {
    type: 'string'
    userAssignedIdentities: {
      {customized property}: {}
    }
  }
  location: 'string'
  name: 'string'
  properties: {
    description: 'string'
    identifier: {}
    sharingProfile: {
      communityGalleryInfo: {
        eula: 'string'
        publicNamePrefix: 'string'
        publisherContact: 'string'
        publisherUri: 'string'
      }
      permissions: 'string'
    }
    softDeletePolicy: {
      gracePeriodInDays: int
      isSoftDeleteEnabled: bool
      retentionPeriodInDays: int
    }
  }
  tags: {
    {customized property}: 'string'
  }
}
