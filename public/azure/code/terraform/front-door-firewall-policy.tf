resource "azurerm_frontdoor_firewall_policy" "main" {
  name                = "waf${local.naming_suffix}"
  resource_group_name = azurerm_resource_group.main.name
  enabled             = true
  mode                = "Prevention"

  managed_rule {
    type    = "DefaultRuleSet"
    version = "1.0"
  }
}
