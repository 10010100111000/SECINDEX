# Services & Ports Taxonomy

Status: draft for review. This is a navigation taxonomy, not a complete protocol inventory.

## Homepage requirements

- Primary index: port number, service/protocol name and transport (TCP/UDP).
- Search: port, service name, protocol and aliases.
- Secondary browse: service families below.
- Do not imply that a default port proves the service identity.
- One service may map to multiple ports/protocols; non-standard ports remain valid.

## Left navigation

- File Transfer & File Sharing
  - FTP
  - TFTP
  - SMB / CIFS
  - NFS
  - Rsync
  - WebDAV
- Remote Access & Remote Management
  - SSH
  - Telnet
  - RDP
  - VNC
  - WinRM
  - Legacy r-services
- Name Resolution & Network Infrastructure
  - DNS
  - NetBIOS
  - LLMNR / NBT-NS
  - mDNS
  - SNMP
  - NTP
  - DHCP
- Directory Services & Authentication
  - LDAP / LDAPS
  - Kerberos
  - MSRPC / RPC
  - RADIUS
  - TACACS+
- Web Servers & Middleware
  - HTTP / HTTPS
  - IIS
  - Apache / Nginx
  - Tomcat / AJP
  - Jenkins
  - Management interfaces
- Databases & Messaging
  - MSSQL
  - MySQL / MariaDB
  - PostgreSQL
  - Oracle
  - MongoDB
  - Redis
  - Memcached
  - Elasticsearch
  - RabbitMQ
- Mail
  - SMTP
  - POP3
  - IMAP
- Development, Monitoring & Infrastructure
  - Git services
  - Docker API
  - Kubernetes API
  - JMX / RMI
  - Prometheus
  - Grafana
  - Zabbix
  - Consul / etcd

## Article outline guidance

Select only sections that fit the service:

- port and protocol facts;
- identification and fingerprinting;
- anonymous/unauthenticated access, if relevant;
- enumeration targets and commands;
- authenticated enumeration, if relevant;
- configuration weaknesses and vulnerability checks;
- exploitation/follow-on access, if relevant;
- related tools and topics.

## Reference alignment

- HackTricks: service enumeration topic discovery and breadth.
- Nmap Reference Guide: scan behavior, service/version detection and NSE syntax.
- Protocol/vendor documentation: authoritative protocol behavior and service-specific details.

Review questions:
- Are service families mutually understandable?
- Are protocol and implementation distinctions clear (e.g. SMB vs NetBIOS; HTTP vs IIS)?
- Are port aliases and transport protocols accurate?
- Does every proposed page have enough independent quick-reference value?
