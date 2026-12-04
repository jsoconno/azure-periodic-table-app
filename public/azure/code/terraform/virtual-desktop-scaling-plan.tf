terraform {
  required_providers {
    azapi = {
      source  = "Azure/azapi"
      version = "~> 2.0"
    }
  }
}

variable "hostPoolId" {
  type = string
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
  type      = "Microsoft.DesktopVirtualization/scalingPlans@2026-04-16"
  name      = var.name
  parent_id = var.parent_id
  location  = var.location

  body = {
    properties = {
      hostPoolType = "Pooled"
      timeZone     = "UTC"
      schedules = [
      ]
      hostPoolReferences = [
        {
          hostPoolArmPath    = var.hostPoolId
          scalingPlanEnabled = false
        }
      ]
    }
  }
}
