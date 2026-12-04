terraform {
  required_providers {
    azapi = {
      source  = "Azure/azapi"
      version = "~> 2.0"
    }
  }
}

variable "name" {
  type = string
}

variable "parent_id" {
  description = "Full Azure resource ID of the parent resource or resource group."
  type        = string
}

resource "azapi_resource" "example" {
  type      = "Microsoft.DocumentDB/databaseAccounts/sqlDatabases/containers@2026-03-15"
  name      = var.name
  parent_id = var.parent_id

  body = {
    properties = {
      resource = {
        id = var.name
        partitionKey = {
          paths = [
            "/tenantId"
          ]
          kind = "Hash"
        }
      }
    }
  }
}
