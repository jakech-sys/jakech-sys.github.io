---
title: Docker Swarm and Kubernetes on Azure
slug: docker-swarm-kubernetes-azure
summary: Group deployment of a containerized Node.js and MySQL application across Docker Compose, Docker Swarm, and Azure Kubernetes Service.
published: true
categories: [Docker, Azure, Kubernetes]
status: Completed
order: 3
report: /documents/azure-container-platform-project.pdf
---

## Objective

The project evaluated Docker Swarm and Kubernetes for deploying a containerized Node.js and MySQL application on Azure.

This was a group assignment. The documented contribution summarized here includes John AKECH's Kubernetes and AKS implementation work.

## Architecture

The solution used a local Docker Compose environment, a three-node Docker Swarm cluster on Azure virtual machines, and a three-node Azure Kubernetes Service cluster.

The Docker and Kubernetes application used MySQL for persistence. Docker Swarm used a replicated application service, overlay network, secrets, and an Azure Load Balancer. Kubernetes used ConfigMaps, a StatefulSet, a Headless Service, persistent storage, a Deployment, a Service, and a Horizontal Pod Autoscaler.

## Environment

- Node.js application
- Docker and Docker Compose
- Docker Swarm
- MySQL 8.0
- Docker Desktop Kubernetes
- Azure Virtual Network and subnets
- Azure Load Balancer
- Azure Network Security Group
- Azure Monitor
- Azure Kubernetes Service
- ApacheBench

## Implementation

John AKECH's documented scope for the Kubernetes stage included:

- Defining MySQL Group Replication ConfigMap and persistent storage
- Deploying a MySQL three-replica StatefulSet
- Configuring the MySQL Headless Service
- Deploying the FlashTans application
- Configuring application replicas and service exposure
- Configuring and testing the Horizontal Pod Autoscaler
- Applying the validated manifests to Azure Kubernetes Service
- Running public load tests
- Testing application and MySQL pod recovery

The group also completed local Docker Compose, Docker image publication, Docker Swarm, Azure networking, and monitoring stages.

## Engineering decisions

Docker Swarm was selected as a simpler orchestration stage because it could reuse an adapted Compose stack. Kubernetes was used for the final resilient architecture because its StatefulSet, persistent storage, HPA, and workload controllers provided stronger scaling and self-healing behavior.

MySQL Group Replication used a three-member StatefulSet with stable DNS discovery. Persistent storage preserved database state independently of individual Pod lifecycles.

## Security considerations

The Azure NSG scoped administrative, HTTP, HTTPS, Swarm, Kubernetes API, and MySQL ports to the required sources. Docker Swarm stored its database password in a Docker secret instead of displaying it in the Compose file.

The Kubernetes stage used Kubernetes Secrets and separate network services. The report did not present the exercise environment as production-hardened.

## Testing and verification

- Docker Compose application and database startup
- Named-volume persistence across container recreation
- Local MySQL Group Replication health
- Local HPA scale-out and scale-in
- Local application Pod replacement
- AKS node and workload verification
- 20,000-request ApacheBench public load test
- Public HPA scale-out and scale-in
- Deleted application Pod recovery
- Deleted MySQL secondary replica recovery

## Actual results

- Both Docker Compose services reached healthy status
- The MySQL persistence test remained available after the Compose down/up cycle
- Three MySQL replicas joined Group Replication with one PRIMARY and two SECONDARY members
- The local HPA scaled application Pods out to six and back down after load ended
- The same manifest files were applied successfully to a three-node AKS cluster
- The public AKS load test completed 20,000 requests with zero failures
- The HPA responded to CPU load and scaled the application back down afterward
- A deleted application Pod was replaced automatically
- A deleted `mysql-1` Pod was recreated and rejoined Group Replication
- The public application remained healthy during MySQL recovery

The public load-test and recovery outcomes are team-project results. The report identifies John AKECH's scope for the Kubernetes and AKS implementation stage.

## Troubleshooting

The project tested Pod replacement, StatefulSet recovery, persistent storage, HPA behavior, public load handling, MySQL replication, and application availability. The report records the Kubernetes and AKS checks directly rather than inferring successful operation from deployment status alone.

## Limitations

- This was a class environment rather than a production multi-region architecture
- Azure infrastructure and public endpoints may change after the course submission
- The report does not establish a complete operational service-level objective
- Team contributions must remain distinguished from individual work

## Lessons learned

Docker Swarm was straightforward to configure through an adapted Compose stack. Kubernetes required more configuration but provided stronger automation for HPA scaling, application recovery, StatefulSet database recreation, persistent storage, and service exposure.

## References

- [Submitted Project Part II report](/documents/azure-container-platform-project.pdf)
- [Docker Swarm documentation](https://docs.docker.com/engine/swarm/)
- [Docker Compose documentation](https://docs.docker.com/compose/)
- [Azure Kubernetes Service documentation](https://learn.microsoft.com/azure/aks/)
- [Kubernetes StatefulSet documentation](https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/)
