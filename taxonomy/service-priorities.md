# Service Coverage Priority Tiers

Status: proposed initial scope for review. Priority is based on general pentest/lab frequency and usefulness as a quick-reference topic, not severity.

## Core

These services should receive dedicated, early-stage pages and prominent homepage access.

### File transfer and remote access
- FTP
- SSH (include SFTP as an SSH subsystem)
- SMB / CIFS
- RDP
- WinRM
- NFS

### Name resolution, directory and authentication
- DNS
- LDAP / LDAPS
- Kerberos
- NetBIOS
- MSRPC / DCE-RPC
- RPCBind / Portmapper
- SNMP

### Web and common middleware
- HTTP / HTTPS
- AJP
- Tomcat (product-specific page linked from Web)
- FastCGI (distinct backend interface)

### Databases and caches
- MSSQL
- MySQL / MariaDB
- PostgreSQL
- Oracle TNS
- Redis
- MongoDB
- Elasticsearch
- Memcached

### Mail and messaging
- SMTP
- POP3
- IMAP

### Infrastructure and management
- Docker API / Registry
- VNC
- IPMI
- Jenkins (product-specific page linked from Web)
- Java RMI / JDWP

Core means early content priority. Some entries (e.g. Docker API, JDWP) are not necessarily common in every environment, but have distinct security-testing value and recurring lab relevance.

## Extended

Create dedicated pages as content is researched; show these in family indexes but do not let them dominate the first-screen common-port index.

- TFTP
- Telnet
- Rsync
- WebDAV
- RADIUS
- TACACS+
- NTP
- DHCP
- IPsec / IKE
- SOCKS / HTTP proxy (Squid)
- SMTP submission variants
- IRC
- MQTT
- AMQP / RabbitMQ
- CouchDB
- Cassandra
- InfluxDB
- HSQLDB
- Subversion
- Git services
- Kubernetes API
- Prometheus
- Grafana
- Zabbix
- Splunk
- ADB
- X11
- RTSP
- SIP / VoIP
- iSCSI
- IPP / LPD / JetDirect
- EPMD
- distcc
- Docker Registry (if not combined with Docker API page)

## Specialized

Keep discoverable in a specialized family. Author dedicated pages when a realistic user/test scenario and sufficient technical material exist.

### OT / ICS
- Modbus
- DNP3
- IEC 60870-5-104
- IEC 61850 MMS
- OPC UA
- EtherNet/IP
- BACnet
- PROFINET

### Enterprise/vendor-specific and niche
- SAPRouter
- SAP services
- IBM MQ
- NDMP
- GlusterFS
- Bitcoin/P2P services
- TiDB and other less common database services
- Vendor-specific backup, storage, firewall and management interfaces
- Printer and device-specific management protocols

## Exclusions / separate domains

Do not make these generic service pages just because they have a port or HTTP interface:

- Individual web applications/CMS/frameworks (WordPress, Drupal, Grafana UI, Jenkins UI, etc.) belong in Web Security or product-specific Web topics, linked from HTTP.
- AD attack techniques belong in Active Directory; generic LDAP/Kerberos protocol facts remain in Services & Ports.
- SFTP is not a separate FTP service/port; it is an SSH subsystem.
- Dynamic RPC endpoints should not be represented as one fixed port.
- Port numbers alone do not justify a dedicated article.

## Promotion/demotion rules

A topic may move between tiers when:
- repeated appearance in labs and real-world assessments is demonstrated;
- there are enough distinct enumeration/testing steps to justify a standalone page;
- official protocol/vendor documentation and maintained tools provide enough reliable material;
- it is frequently searched or repeatedly encountered by the target audience.

A topic should remain grouped when it has little standalone testing content or merely duplicates another canonical page.
