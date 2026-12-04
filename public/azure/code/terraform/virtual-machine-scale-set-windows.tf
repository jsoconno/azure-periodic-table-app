variable "administrator_password" {
  type      = string
  sensitive = true
}

resource "azurerm_windows_virtual_machine_scale_set" "main" {
  name                 = "vmss-${local.naming_suffix}"
  resource_group_name  = azurerm_resource_group.main.name
  location             = azurerm_resource_group.main.location
  sku                  = "Standard_F2"
  instances            = 1
  admin_password       = var.administrator_password
  admin_username       = "adminuser"
  computer_name_prefix = "vm-"

  source_image_reference {
    publisher = "MicrosoftWindowsServer"
    offer     = "WindowsServer"
    sku       = "2016-Datacenter-Server-Core"
    version   = "latest"
  }

  os_disk {
    storage_account_type = "Standard_LRS"
    caching              = "ReadWrite"
  }

  network_interface {
    name    = "vmss-${local.naming_suffix}"
    primary = true

    ip_configuration {
      name      = "vmss-${local.naming_suffix}"
      primary   = true
      subnet_id = azurerm_subnet.internal.id
    }
  }
}
