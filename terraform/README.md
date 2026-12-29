# Civo Kubernetes cluster

Creates a private network, a firewall and a k3s cluster (2 x `g4s.kube.small` in `FRA1` by default).

## Start

You need Terraform 1.5 or newer and an API key from the Civo dashboard (Security section of your profile).

```bash
cd terraform
export CIVO_TOKEN="your-api-key"
cp terraform.tfvars.example terraform.tfvars   # put your public IP in it
terraform init
terraform plan
terraform apply
```

## Connect

```bash
mkdir -p ~/.kube
(umask 077; terraform output -raw kubeconfig > ~/.kube/civo-flashcards)
export KUBECONFIG=~/.kube/civo-flashcards
kubectl get nodes
```

## Remove

```bash
terraform destroy
```

## Notes

- The firewall opens 80 and 443 to everyone, and 6443 (Kubernetes API) only to `api_allowed_cidrs`.
  If your IP changes, update `terraform.tfvars` and run `terraform apply` again.
- `terraform.tfstate` is kept locally and contains the cluster admin kubeconfig. Do not commit or share it.
- Settings are described in `variables.tf`.
