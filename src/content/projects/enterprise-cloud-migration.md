---
title: Enterprise Cloud Migration
slug: enterprise-cloud-migration
summary: Team migration of Flash Tans from MySQL to MongoDB on Kubernetes, with infrastructure, HTTPS access, monitoring, backup procedures, and verified recovery.
published: true
categories: [Cloud Computing, Infrastructure, Kubernetes]
status: Completed
order: 1
repository: https://github.com/saul888/Group3-Cloud-Migration-2026
report: https://github.com/saul888/Group3-Cloud-Migration-2026/blob/main/docs/Group3_Final_Report_PDF.pdf
---

## Objective

This course project migrated Flash Tans from MySQL to MongoDB and operated the destination on Kubernetes.

The project migrated the application from MySQL to MongoDB and operated the destination on a Kubernetes cluster. It also covered public HTTPS access, monitoring, backup and restore practices, security controls, autoscaling, and recorded verification.

This was a team project. The responsibilities below describe John AKECH's contributions only.

## Architecture

The deployed environment used Azure-hosted infrastructure to run an OpenStack DevStack environment. Terraform provisioned the OpenStack network, compute nodes, floating IP, and security groups. A three-member Kubernetes cluster ran the application and MongoDB workloads.

The public route used Azure networking and Apache or HAProxy forwarding to an OpenStack floating IP, then Traefik routing to the application or Grafana services. The application used a MongoDB replica set, with Grafana and Prometheus-based monitoring.

The repository documents the environment and configuration:

- [Deployment guide](https://github.com/saul888/Group3-Cloud-Migration-2026/blob/main/docs/deployment-guide.md)
- [Infrastructure configuration](https://github.com/saul888/Group3-Cloud-Migration-2026/tree/main/infrastructure)
- [Kubernetes configuration](https://github.com/saul888/Group3-Cloud-Migration-2026/tree/main/kubernetes)

## Environment

- Microsoft Azure-hosted virtual machine
- OpenStack DevStack
- Terraform
- Kubernetes with kubeadm and Calico
- Traefik for ingress routing
- Apache and HAProxy for public forwarding
- cert-manager and HTTPS/TLS
- MongoDB replica set
- Prometheus, Grafana, and alerting
- Docker and Kubernetes autoscaling

## Implementation

John AKECH contributed to:

- Terraform and OpenStack infrastructure provisioning
- Azure public routing and network forwarding
- TLS and public HTTPS configuration
- OpenStack and Azure security group work
- MongoDB database NetworkPolicy configuration
- Original security, total cost of ownership, and power usage effectiveness analysis

The complete team implementation also included Kubernetes cluster setup, MongoDB storage and replication, application migration, monitoring, backup automation, restore testing, and autoscaling.

## Engineering decisions

The team used an OpenStack environment hosted inside Azure to separate the cloud infrastructure and Kubernetes exercise from the public-facing network path. Kubernetes ingress and Traefik provided application routing, while public forwarding and firewall controls limited access to required destinations.

MongoDB replication improved database availability across the three Kubernetes nodes. TLS was added for public HTTPS access, and monitoring was separated between application infrastructure and database visibility.

The repository records the migration strategy and rollback considerations:

- [Migration strategy and rollback](https://github.com/saul888/Group3-Cloud-Migration-2026/blob/main/docs/milestone1_planning.md)

## Security considerations

Public access was restricted through Azure and OpenStack network controls. TLS was used for public HTTPS endpoints, and database network policy restricted MongoDB ingress.

The repository also records remaining controls that require continued review, including secret handling, image lifecycle management, least-privilege rules, and credential rotation. Populated secrets, private keys, Terraform state, and database backups are not committed.

## Testing and verification

The team recorded tests for:

- Kubernetes node readiness and application pod recovery
- MongoDB replica-set health and failover
- HTTPS connectivity and certificate verification
- MongoDB network-policy enforcement
- Backup completion and restore drills
- Horizontal Pod Autoscaling behavior
- Public availability and load behavior
- Container image vulnerability scanning

The repository separates final recorded results from preliminary tests and failed or incomplete validation.

## Actual results

The recorded team results include:

- Eight legacy MySQL products migrated into a destination containing three preexisting products, for 11 total MongoDB products
- All three Team 3 products verified after migration
- Docker Scout baseline-to-production scan with 31 findings reduced to zero at scan time
- Horizontal Pod Autoscaling observed from two pods to four and back to two
- 14,494 HTTPS requests during the recorded load test, with zero reported failures and a p95 latency of 75 milliseconds
- Successful scheduled backup and restore verification
- 99.5612 percent blackbox availability across available samples, which was not presented as a complete 24-hour SLA

These are team-level results. They do not imply that every implementation, test, or recorded metric was John AKECH's individual work.

## Troubleshooting

The project evidence records routing, certificate, MongoDB, network-policy, backup, restore, probe, and autoscaling issues and their verification outcomes.

The project documentation also identifies limitations in the evidence, including external public-browser verification gaps, a failed combined fresh rebuild, and the need to distinguish complete final checks from earlier preliminary snapshots.

## Limitations

- The combined fresh-install sequence was not executed as a complete rebuild.
- The live application's availability, public domain, and team infrastructure may change after the course submission.
- The 99.5612 percent availability figure represented available samples, not a complete contractual SLA measurement.
- The MongoDB image used by the project reached end-of-life status and would require a compatibility review before an upgrade.
- The project was a nested environment on shared Azure and OpenStack infrastructure, not a production multi-region deployment.

## Lessons learned

The project demonstrated the relationship between infrastructure, routing, application migration, database replication, security policy, monitoring, and recovery. It also emphasized preserving original evidence, recording limitations, and separating verified outcomes from planned or preliminary work.

## References

- [Team repository](https://github.com/saul888/Group3-Cloud-Migration-2026)
- [Final repository and rubric audit](https://github.com/saul888/Group3-Cloud-Migration-2026/blob/main/docs/final-repository-audit.md)
- [Phase 5 final recorded results](https://github.com/saul888/Group3-Cloud-Migration-2026/blob/main/docs/milestone3/final-recorded-results.md)
- [Security, TCO, and PUE analysis](https://github.com/saul888/Group3-Cloud-Migration-2026/blob/main/docs/milestone3/security-tco-pue.md)
- [Final verification evidence](https://github.com/saul888/Group3-Cloud-Migration-2026/tree/main/evidence/final-verification/2026-12-06)
