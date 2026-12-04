terraform {
  required_providers {
    azapi = {
      source  = "Azure/azapi"
      version = "~> 2.0"
    }
  }
}

variable "resource_id" {
  description = "Full Azure resource ID of the existing Microsoft.VirtualMachineImages/imageTemplates resource."
  type        = string
}

data "azapi_resource" "example" {
  type        = "Microsoft.VirtualMachineImages/imageTemplates@2025-10-01"
  resource_id = var.resource_id
}

output "resource_name" {
  value = data.azapi_resource.example.name
}
