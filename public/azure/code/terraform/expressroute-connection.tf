resource "azurerm_virtual_network_gateway_connection" "onpremise" {
  name                = "gc-${local.naming_suffix}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name

  type                       = "ExpressRoute"
  virtual_network_gateway_id = azurerm_virtual_network_gateway.main.id
  express_route_circuit_id   = azurerm_express_route_circuit.main.id

}
