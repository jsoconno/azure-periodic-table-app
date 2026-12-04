variable "administrator_upn" {
  type = string
}

resource "azurerm_analysis_services_server" "server" {
  name                     = "as${local.naming_suffix}"
  location                 = azurerm_resource_group.main.location
  resource_group_name      = azurerm_resource_group.main.name
  sku                      = "S0"
  admin_users              = [var.administrator_upn]
  power_bi_service_enabled = true


  tags = var.tags
}
