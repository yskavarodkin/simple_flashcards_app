resource "civo_network" "this" {
  label = "${var.cluster_name}-network"
}

resource "civo_firewall" "this" {
  name                 = "${var.cluster_name}-firewall"
  network_id           = civo_network.this.id
  create_default_rules = false

  ingress_rule {
    label      = "kubernetes-api"
    protocol   = "tcp"
    port_range = "6443"
    cidr       = var.api_allowed_cidrs
    action     = "allow"
  }

  ingress_rule {
    label      = "http"
    protocol   = "tcp"
    port_range = "80"
    cidr       = ["0.0.0.0/0"]
    action     = "allow"
  }

  ingress_rule {
    label      = "https"
    protocol   = "tcp"
    port_range = "443"
    cidr       = ["0.0.0.0/0"]
    action     = "allow"
  }

  egress_rule {
    label      = "all-tcp"
    protocol   = "tcp"
    port_range = "1-65535"
    cidr       = ["0.0.0.0/0"]
    action     = "allow"
  }

  egress_rule {
    label      = "all-udp"
    protocol   = "udp"
    port_range = "1-65535"
    cidr       = ["0.0.0.0/0"]
    action     = "allow"
  }

  egress_rule {
    label    = "icmp"
    protocol = "icmp"
    cidr     = ["0.0.0.0/0"]
    action   = "allow"
  }
}

resource "civo_kubernetes_cluster" "this" {
  name               = var.cluster_name
  cluster_type       = "k3s"
  kubernetes_version = var.kubernetes_version
  network_id         = civo_network.this.id
  firewall_id        = civo_firewall.this.id
  write_kubeconfig   = true

  pools {
    label      = "default"
    size       = var.node_size
    node_count = var.node_count
  }
}
