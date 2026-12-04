terraform {
  required_providers {
    azapi = {
      source  = "Azure/azapi"
      version = "~> 2.0"
    }
  }
}

variable "administratorLogin" {
  type = string
}

variable "administratorPassword" {
  sensitive = true
  type      = string
}

variable "location" {
  type = string
}

variable "name" {
  type = string
}

variable "parent_id" {
  description = "Full Azure resource ID of the parent resource or resource group."
  type        = string
}

resource "azapi_resource" "example" {
  type      = "Microsoft.DBforPostgreSQL/flexibleServers@2026-10-01"
  name      = var.name
  parent_id = var.parent_id
  location  = var.location

  body = {
    sku = {
      name = "Standard_B1ms"
      tier = "Burstable"
    }
    properties = {
      version                    = "16"
      administratorLogin         = var.administratorLogin
      administratorLoginPassword = var.administratorPassword
      storage = {
        storageSizeGB = 32
      }
      network = {
        publicNetworkAccess = "Disabled"
      }
    }
  }
}
