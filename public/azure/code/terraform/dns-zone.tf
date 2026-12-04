variable "domain_name" {
  type = string
}

resource "azurerm_dns_zone" "example-public" {
  name                = var.domain_name
  resource_group_name = azurerm_resource_group.main.name
}
