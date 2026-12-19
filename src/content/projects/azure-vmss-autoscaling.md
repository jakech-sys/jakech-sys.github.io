---
title: Azure VMSS Autoscaling
slug: azure-vmss-autoscaling
summary: An individual Azure infrastructure lab covering VM scale-set deployment, CPU-based elasticity, network security, and verified scale-out behavior.
published: true
categories: [Azure, Infrastructure, Autoscaling]
status: Completed
order: 4
report: /documents/azure-vmss-autoscaling-project.pdf
---

## Objective

Deploy a Linux Virtual Machine Scale Set that can respond to changing demand while limiting administrative access to SSH.

## Implementation

I created an Azure resource group and deployed a Flexible-orchestration VM scale set using Ubuntu Server 24.04 LTS. I configured an NSG rule for SSH on TCP port 22, added CPU-based scaling rules, and tested the deployment from Windows.

The autoscaling policy maintained one instance by default, scaled to two instances above 70 percent average CPU, and returned to one instance below 30 percent.

## Verification

- Confirmed successful VMSS provisioning and one running instance
- Verified SSH access using key authentication
- Confirmed TCP port 22 was reachable
- Confirmed ports 80, 443, and 3445 were not reachable
- Generated CPU load with `stress-ng`
- Observed scale-out from one instance to two
- Observed scale-in after CPU utilization decreased

## Engineering decisions

The 70 percent and 30 percent thresholds provided a clear margin between scale-out and scale-in actions. A one-to-two instance limit demonstrated elasticity while keeping the student-subscription deployment small.

The NSG allow rule was limited to SSH rather than exposing unnecessary application ports.

## Security and limitations

The private SSH key remained with the client, and the deployment was limited to the course exercise. The Terraform example in the report illustrates Infrastructure as Code structure; it was not a complete deployed Terraform configuration.

Azure was responsible for the underlying cloud platform, while the customer-controlled operating system, SSH credentials, applications, data, and network rules remained responsible for user-managed security.

## Lessons learned

The project demonstrated how infrastructure, metrics, network controls, and verification are connected. The CPU stress test also showed that autoscaling must be validated after its evaluation window and observed through live instance state rather than configuration alone.

## References

- [Submitted project report](/documents/azure-vmss-autoscaling-project.pdf)
- [Azure Virtual Machine Scale Sets documentation](https://learn.microsoft.com/azure/virtual-machine-scale-sets/)
- [Azure Linux Virtual Machine Scale Set resource](https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/resources/linux_virtual_machine_scale_set)
