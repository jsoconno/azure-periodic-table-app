terraform {
  required_providers {
    azapi = {
      source  = "Azure/azapi"
      version = "~> 2.0"
    }
  }
}

variable "administratorObjectId" {
  type = string
}

variable "location" {
  type = string
}

variable "name" {
  type = string
}

variable "tenantId" {
  type = string
}

variable "parent_id" {
  description = "Full Azure resource ID of the parent resource or resource group."
  type        = string
}

resource "azapi_resource" "example" {
  type      = "Microsoft.KeyVault/managedHSMs@2026-05-15"
  name      = var.name
  parent_id = var.parent_id
  location  = var.location

  body = {
    sku = {
      family = "B"
      name   = "Standard_B1"
    }
    properties = {
      tenantId = var.tenantId
      initialAdminObjectIds = [
        var.administratorObjectId
      ]
      enablePurgeProtection     = true
      softDeleteRetentionInDays = 90
    }
  }
}
