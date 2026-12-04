variable "on_premises_gateway_ip" {
  type = string
}

resource "azurerm_local_network_gateway" "home" {
  name                = "lgw-${local.naming_suffix}"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  gateway_address     = var.on_premises_gateway_ip
  address_space       = ["10.0.0.0/16"]
}
