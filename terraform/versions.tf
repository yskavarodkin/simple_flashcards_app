terraform {
  required_version = ">= 1.5"

  required_providers {
    civo = {
      source  = "civo/civo"
      version = "~> 1.5"
    }
  }
}

# The API token is read from the CIVO_TOKEN environment variable,
# so it never ends up in the code or in a tfvars file.
provider "civo" {
  region = var.region
}
