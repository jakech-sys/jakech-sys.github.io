---
title: OpenStack Private Networking and Application Deployment
slug: openstack-networking-application
summary: Individual private-cloud deployment covering network isolation, routing, role-based access, security groups, Floating IP access, and application connectivity.
published: true
categories: [OpenStack, Networking, Security]
status: Completed
order: 2
report: /documents/openstack-networking-project.pdf
---

## Objective

Build two private OpenStack networks, test isolation and routing, configure project roles and security groups, and deploy the Flash Tans application on VM1.

This was an individual Cloud Computing Systems project.

## Architecture

The environment used DevStack on Ubuntu 24.04 inside WSL2. A router connected two tenant networks:

- `private-net-a`: 192.168.10.0/24
- `private-net-b`: 192.168.20.0/24

VM1 and VM2 used private-net-a. VM3 and VM4 used private-net-b. VM1 hosted the Flash Tans application and had an OpenStack Floating IP mapped to its fixed address.

## Environment

- OpenStack DevStack
- Horizon and OpenStack CLI
- Ubuntu 24.04 cloud images
- Ubuntu VM instances
- OpenStack router and private networks
- OpenStack security groups
- Floating IP
- SSH
- Node.js
- Express
- EJS
- MySQL

## Implementation

- Verified available project quotas
- Assigned an administrator role to `team_admin`
- Assigned a reader role to `team_member`
- Verified that the reader account received HTTP 403 Forbidden when attempting network creation
- Created private-net-a and private-net-b
- Created four Ubuntu instances across the two networks
- Configured router interfaces for both private subnets
- Created and attached the `flash-tans-sg` security group
- Allowed SSH and scoped application access
- Allocated and associated a Floating IP
- Transferred the application files over SSH
- Corrected Linux filename case mismatches in Node.js imports
- Configured the Express listener on `0.0.0.0:3000`
- Created the MySQL database and application account
- Started and verified the Flash Tans application

## Engineering decisions

The tenant networks remained separate and a router provided only the required cross-subnet path. VM1 used a dedicated security group that limited application access to approved sources.

The application listener was bound to `0.0.0.0` so it could accept requests beyond loopback, while the database and application configuration remained isolated through environment settings.

## Security considerations

Reader permissions were enforced by the OpenStack API even where Horizon displayed the create-network form. VM1 used both the default security group and `flash-tans-sg`.

The application port was limited to private-network sources and a separately verified management path. The Floating IP did not make the application globally public; it provided private-cloud external-network access only within the demonstrated environment.

## Testing and verification

- Verified the Horizon quota summary
- Tested network creation using administrator and reader roles
- Checked VM1-to-VM3 isolation before router configuration
- Verified inter-subnet ping after router configuration
- Tested SSH access
- Tested MySQL database initialization
- Checked Node.js listening sockets
- Tested HTTP access from VM3 to VM1
- Tested the Floating IP from WSL
- Tested the storefront from Windows Chrome

## Actual results

- The reader account received HTTP 403 Forbidden for network creation
- VM1 initially could not reach VM3 and recorded 100 percent ping loss
- After router configuration, VM1 received four replies from VM3 with zero percent packet loss
- VM1 listened on `0.0.0.0:3000`
- VM3 received HTTP 200 from VM1 on port 3000
- WSL received HTTP 200 through Floating IP 172.24.4.142
- Windows Chrome successfully loaded the storefront after the host route and security-group access path were corrected

The Windows browser test demonstrated access through the private-cloud environment. It did not establish global Internet reachability.

## Troubleshooting

The project encountered and resolved a database authentication error, Linux filename case mismatches, SSH timeout behavior, a loopback listener issue, and Windows-to-WSL routing that initially sent Floating IP traffic toward the wrong gateway.

The final verification separated IP connectivity, SSH access, application startup, database initialization, private-network HTTP access, Floating IP access, and Windows browser reachability.

## Limitations

- The external network address was private to the OpenStack environment and not globally routable
- Windows browser access required a temporary host route and a narrowly added security-group rule
- The application exposure was limited to the documented private-cloud exercise
- The report did not demonstrate reachability from arbitrary Internet networks

## Lessons learned

Routing, application startup, database initialization, HTTP connectivity, and browser reachability required separate verification. Network policy could not be validated from configuration alone.

## References

- [Submitted Project Part III report](/documents/openstack-networking-project.pdf)
- [OpenStack networking documentation](https://docs.openstack.org/neutron/latest/)
- [OpenStack security group documentation](https://docs.openstack.org/neutron/latest/admin/adv-features.html)
- [OpenStack Floating IP documentation](https://docs.openstack.org/neutron/latest/admin/adv-features.html)
