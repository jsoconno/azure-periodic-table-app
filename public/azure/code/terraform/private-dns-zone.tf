resource "azurerm_private_dns_zone" "main" {
  name                = "internal.example.com"
  resource_group_name = azurerm_resource_group.main.name
}
