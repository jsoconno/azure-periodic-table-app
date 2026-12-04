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

variable "vmSize" {
  type = string
}

variable "parent_id" {
  description = "Full Azure resource ID of the parent resource or resource group."
  type        = string
}

resource "azapi_resource" "example" {
  type      = "Microsoft.ContainerService/managedClusters/agentPools@2026-09-01"
  name      = var.name
  parent_id = var.parent_id

  body = {
    properties = {
      mode   = "User"
      count  = 1
      vmSize = var.vmSize
      osType = "Linux"
    }
  }
}
