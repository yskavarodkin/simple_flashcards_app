variable "region" {
  description = "Civo region code, e.g. FRA1, LON1 or NYC1."
  type        = string
  default     = "FRA1"
}

variable "cluster_name" {
  description = "Cluster name, unique within the Civo account. Also used to name the network and firewall."
  type        = string
  default     = "flashcards"
}

variable "kubernetes_version" {
  description = "k3s version to install (see `civo kubernetes versions`). null picks the latest stable."
  type        = string
  default     = null
}

variable "node_size" {
  description = "Node size (see `civo size list`)."
  type        = string
  default     = "g4s.kube.small"
}

variable "node_count" {
  description = "Number of worker nodes."
  type        = number
  default     = 2

  validation {
    condition     = var.node_count >= 1 && floor(var.node_count) == var.node_count
    error_message = "node_count must be a whole number, 1 or more."
  }
}

variable "api_allowed_cidrs" {
  description = "CIDRs allowed to reach the Kubernetes API (port 6443), e.g. [\"203.0.113.7/32\"]."
  type        = list(string)

  validation {
    condition     = length(var.api_allowed_cidrs) > 0 && alltrue([for c in var.api_allowed_cidrs : can(cidrhost(c, 0))])
    error_message = "api_allowed_cidrs needs at least one valid CIDR, such as 203.0.113.7/32."
  }
}
