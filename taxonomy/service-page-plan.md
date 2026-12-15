# Initial Service Page Plan

Status: proposed first content batch. This is a page planning list, not an assertion that pages are written or verified.

## First batch — high-value standalone pages

### File transfer, sharing and remote access
- FTP / FTPS
- SSH (including SFTP subsystem)
- SMB / CIFS
- NFS
- RDP
- WinRM

### Name resolution, directory and RPC
- DNS
- LDAP / LDAPS
- Kerberos
- NetBIOS
- MSRPC / DCE-RPC
- RPCBind / Portmapper

### Web and backend interfaces
- HTTP / HTTPS
- AJP
- FastCGI (confirm scope before authoring)

### Databases and caches
- MSSQL
- MySQL / MariaDB
- PostgreSQL
- Oracle TNS
- Redis
- MongoDB
- Elasticsearch
- Memcached

### Mail and monitoring
- SMTP
- POP3 / POP3S
- IMAP / IMAPS
- SNMP

### Infrastructure and remote interfaces
- Docker API
- Java RMI
- VNC

## Candidates for immediate follow-up

- Rsync
- TFTP
- Telnet
- NTP
- IPMI
- MQTT
- AMQP / RabbitMQ
- CouchDB
- iSCSI
- IPsec / IKE
- SOCKS / Squid
- Jenkins and other product-specific web interfaces (these may belong in Web Security rather than Services)

## Do not create separate pages by default

- SFTP: section of SSH unless a distinct SFTP-specific testing workflow justifies a standalone page.
- FTPS: section of FTP unless enough distinct behavior warrants a separate page.
- POP3S and IMAPS: sections/variants of POP3 and IMAP.
- LDAP Global Catalog ports 3268/3269: AD-related LDAP variants linked from LDAP and Active Directory.
- SQL Server Browser UDP/1434: section of MSSQL unless a distinct discovery workflow warrants a separate page.
- Docker Registry: section or linked page under Docker infrastructure until content warrants separation.
- HTTP alternate ports (8080/8443): port-index aliases, not separate service pages.
- Product web consoles (Grafana, Kibana, Jenkins, etc.): Web/product-specific pages, not generic protocol-service pages.

## Page acceptance checklist

A page is ready for the first content batch only when:

- [ ] The user lookup intent is clear.
- [ ] The page has a distinct testing surface and is not a duplicate of another page.
- [ ] Port/transport metadata is sourced and marked as registered/default/common/alternate as appropriate.
- [ ] The outline contains only relevant sections.
- [ ] Commands are checked against official tool documentation.
- [ ] Related tools and adjacent topics link to canonical pages.
- [ ] Right-side TOC headings are concrete and actionable.
- [ ] The page is labelled unverified, source-checked or tested accurately.
