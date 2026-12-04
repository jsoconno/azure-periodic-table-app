resource "azurerm_iothub" "main" {
  name                         = "iot-${local.naming_suffix}"
  resource_group_name          = azurerm_resource_group.main.name
  location                     = azurerm_resource_group.main.location
  local_authentication_enabled = false

  sku {
    name     = "S1"
    capacity = "1"
  }

  tags = var.tags
}
