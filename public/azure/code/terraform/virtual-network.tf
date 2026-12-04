resource "azurerm_virtual_network" "main" {
  name                = "vnet-${local.naming_suffix}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  address_space       = ["10.0.0.0/16"]
  dns_servers         = ["10.0.0.4", "10.0.0.5"]

  subnet {
    name             = "vnet-${local.naming_suffix}"
    address_prefixes = ["10.0.1.0/24"]
  }

  subnet {
    name             = "workload"
    address_prefixes = ["10.0.2.0/24"]
    security_group   = azurerm_network_security_group.main.id
  }

  tags = var.tags
}
