terraform {
  required_providers {
    azapi = {
      source  = "Azure/azapi"
      version = "~> 2.0"
    }
  }
}

variable "resource_id" {
  description = "Full Azure resource ID of the existing Microsoft.SecurityInsights/onboardingStates resource."
  type        = string
}

data "azapi_resource" "example" {
  type        = "Microsoft.SecurityInsights/onboardingStates@2025-09-01"
  resource_id = var.resource_id
}

output "resource_name" {
  value = data.azapi_resource.example.name
}
