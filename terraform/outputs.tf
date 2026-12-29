output "cluster_name" {
  value = civo_kubernetes_cluster.this.name
}

output "api_endpoint" {
  value = civo_kubernetes_cluster.this.api_endpoint
}

output "master_ip" {
  value = civo_kubernetes_cluster.this.master_ip
}

output "dns_entry" {
  value = civo_kubernetes_cluster.this.dns_entry
}

output "kubeconfig" {
  value     = civo_kubernetes_cluster.this.kubeconfig
  sensitive = true
}
