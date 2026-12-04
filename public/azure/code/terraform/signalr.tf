resource "azurerm_signalr_service" "main" {
  name                = "sigr-${local.naming_suffix}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name

  sku {
    name     = "Standard_S1"
    capacity = 1
  }

  service_mode = "Default"
}
