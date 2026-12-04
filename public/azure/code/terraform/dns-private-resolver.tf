terraform {
  required_providers {
    azapi = {
      source  = "Azure/azapi"
      version = "~> 2.0"
    }
  }
}

variable "location" {
  type = string
}

variable "name" {
  type = string
}

variable "virtualNetworkId" {
  type = string
}

variable "parent_id" {
  description = "Full Azure resource ID of the parent resource or resource group."
  type        = string
}

resource "azapi_resource" "example" {
  type      = "Microsoft.Network/dnsResolvers@2025-05-01"
  name      = var.name
  parent_id = var.parent_id
  location  = var.location

  body = {
    properties = {
      virtualNetwork = {
        id = var.virtualNetworkId
      }
    }
  }
}
