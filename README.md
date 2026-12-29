# CloudKart Azure – Complete Hands-on Practice Project

A VS Code-ready learning project for practising Azure Compute, Networking, Database, Storage, Identity, Monitoring, Terraform, Docker and CI/CD.

> **Cost safety:** The Terraform starter defaults to a low-cost foundation only. Optional resources such as App Service, Azure SQL, Storage Account and Virtual Machine are disabled until explicitly enabled. Some Azure resources incur charges while provisioned, even when idle. Read `docs/COST-CONTROL.md` before applying.

## What is included

- `application/backend`: Node.js + Express REST API, optional Azure SQL connection, health endpoint.
- `application/frontend`: simple browser UI for the API.
- `application/database`: SQL schema and seed data.
- `terraform`: Azure infrastructure starter with VNet, subnets, NSGs and optional compute/database/storage/monitoring.
- `scripts`: PowerShell setup, validate, deploy and cleanup helpers.
- `pipelines`: Azure Pipelines and GitHub Actions examples.
- `docs`: step-by-step learning labs and troubleshooting.

## Prerequisites

- Azure subscription and permission to create resource groups/resources.
- Windows 10/11 with PowerShell 7 recommended.
- VS Code, Git, Node.js 20+, Terraform 1.6+, Azure CLI.
- Docker Desktop is optional.
- An Azure subscription ID.

## Quick start in VS Code

1. Extract the ZIP.
2. Open the extracted `CloudKart-Azure` folder in VS Code.
3. Open the integrated terminal (PowerShell).
4. Install dependencies:

   ```powershell
   cd application/backend
   npm install
   cd ../frontend
   npm install
   cd ../..
   ```

5. Run the local application:

   ```powershell
   .\scripts\run-local.ps1
   ```

6. Open `http://localhost:5173`. API health: `http://localhost:3000/health`.

## Azure login

```powershell
az login
az account list --output table
az account set --subscription "<SUBSCRIPTION_ID>"
az account show --output table
```

Set the subscription environment variable for Terraform:

```powershell
$env:ARM_SUBSCRIPTION_ID = "<SUBSCRIPTION_ID>"
```

## Terraform – safe foundation

```powershell
cd terraform
Copy-Item terraform.tfvars.example terraform.tfvars
terraform init
terraform fmt -recursive
terraform validate
terraform plan
```

Review the plan carefully. The default plan creates the resource group, VNet, subnets and NSGs only. Then:

```powershell
terraform apply
```

When finished:

```powershell
terraform destroy
```

Destroy removes resources managed by this Terraform state. Confirm that you are using the correct subscription and workspace first. Back up any data you need.

## Enable optional labs

Edit `terraform/terraform.tfvars` and enable only the resource you are currently studying:

```hcl
create_storage_account = true
create_app_service     = true
create_sql_database    = true
create_linux_vm        = true
create_log_analytics   = true
```

Run `terraform plan` again and inspect every resource and estimated cost before `terraform apply`. Azure pricing varies by region, SKU, usage and subscription offer.

## Suggested learning order

1. `docs/01-SETUP.md`
2. `docs/02-NETWORKING-LAB.md`
3. `docs/03-COMPUTE-LAB.md`
4. `docs/04-STORAGE-LAB.md`
5. `docs/05-DATABASE-LAB.md`
6. `docs/06-IDENTITY-SECURITY.md`
7. `docs/07-MONITORING.md`
8. `docs/08-TERRAFORM.md`
9. `docs/09-CICD.md`
10. `docs/10-CAPSTONE.md`

## Important notes

- This is a practice starter, not a production-certified reference architecture.
- The app uses an in-memory product store unless a SQL connection is configured.
- Never commit `terraform.tfvars`, `.env`, passwords, certificates, service-principal secrets or state files.
- Use Managed Identity and Key Vault for production secret access. The starter keeps sensitive integrations optional.
- App Service, SQL, VM, Log Analytics, NAT Gateway, Application Gateway and Private Endpoints can create ongoing charges.
