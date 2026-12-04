import assert from 'node:assert/strict';
import test from 'node:test';
import { getPrivateEndpoints } from '../src/app/data/private-endpoints.ts';

test('storage DNS records stay paired with their group and cloud', () => {
  const blob = getPrivateEndpoints({ id: 'blob-container', resource: 'Microsoft.Storage', entity: 'storageAccounts/blobServices/containers' });
  assert.equal(blob.related, true);
  assert.equal(blob.target, 'Microsoft.Storage/storageAccounts');
  assert.deepEqual(blob.clouds.Commercial[0].groups, ['blob', 'blob_secondary']);
  assert.deepEqual(blob.clouds.Commercial[0].zones, ['privatelink.blob.core.windows.net']);
  assert.deepEqual(blob.clouds.China[0].zones, ['privatelink.blob.core.chinacloudapi.cn']);
  assert.equal(blob.clouds.Government.length, 1);
});

test('static apps, Arc clusters, and sandbox ingress resolve to their own targets', () => {
  const app = getPrivateEndpoints({ id: 'static-web-app', resource: 'Microsoft.Web', entity: 'staticSites' });
  assert.equal(app.related, false);
  assert.deepEqual(app.clouds.Commercial[0].groups, ['staticSites']);
  const arc = getPrivateEndpoints({ id: 'arc-enabled-kubernetes-cluster', resource: 'Microsoft.Kubernetes', entity: 'connectedClusters' });
  assert.equal(arc.target, 'Microsoft.HybridCompute/privateLinkScopes');
  const sandbox = getPrivateEndpoints({ id: 'azure-container-apps-sandboxes', resource: 'Microsoft.App', entity: 'sandboxGroups' });
  assert.deepEqual(sandbox.clouds.Commercial[0].groups, ['managedEnvironments']);
});

test('retired services and service-specific guidance do not inherit generic DNS records', () => {
  assert.equal(getPrivateEndpoints({ id: 'personalizer-service', resource: 'Microsoft.CognitiveServices', entity: 'accounts', lifecycle: 'Retired October 1, 2026.' }), undefined);
  const backup = getPrivateEndpoints({ id: 'backup-vault', resource: 'Microsoft.DataProtection', entity: 'backupVaults' });
  assert.deepEqual(backup.clouds, {});
  assert.match(backup.note.text, /do not currently support/);
});

test('Managed Redis uses its product DNS suffix on the shared Redis Enterprise ARM type', () => {
  const redis = getPrivateEndpoints({ id: 'azure-managed-redis', name: 'Azure Managed Redis', resource: 'Microsoft.Cache', entity: 'redisEnterprise' });
  assert.deepEqual(redis.clouds.Commercial.map(row => row.zones), [['privatelink.redis.azure.net']]);
});
