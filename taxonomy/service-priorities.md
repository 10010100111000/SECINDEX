# Service Coverage Priority Tiers

Status: proposed initial scope for review. Priority is based on general pentest/lab frequency and usefulness as a quick-reference topic, not severity. This file decides content priority; port mappings are maintained separately in port-index.md.

## Core — first dedicated service topics

### File transfer and sharing
- FTP / FTPS
- SSH (include SFTP as an SSH subsystem)
- SMB / CIFS
- NFS
- Rsync (borderline Core/Extended; promote if initial content includes practical enumeration cases)

### Remote access and management
- RDP
- WinRM
- VNC

### Name resolution, directory and authentication
- DNS
- LDAP / LDAPS
- Kerberos
- NetBIOS
- MSRPC / DCE-RPC
- RPCBind / Portmapper
- SNMP

### Web protocol and backend interfaces
- HTTP / HTTPS (protocol-level service checks; application vulnerabilities belong in Web Security)
- AJP
- FastCGI (only if there is enough distinct backend-interface testing content)

### Databases and caches
- MSSQL
- MySQL / MariaDB
- PostgreSQL
- Oracle TNS
- Redis
- MongoDB
- Elasticsearch
- Memcached

### Mail
- SMTP
- POP3
- IMAP

### Infrastructure interfaces
- Docker API (2375/2376)
- Java RMI / Registry
- JDWP (debug interface; may be grouped with Java remote interfaces if content is limited)

Core means early authoring priority. It does not mean all items are equally common in every environment. A borderline entry may be moved to Extended if the content does not justify an independent quick-reference page.

## Extended — second wave

- TFTP
- Telnet
- WebDAV
- RADIUS
- TACACS+
- NTP
- DHCP
- IPsec / IKE
- SOCKS and HTTP proxy (Squid)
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
- etcd
- Prometheus
- Grafana
- Zabbix
- Splunk / Splunkd
- ADB
- X11
- RTSP
- SIP / VoIP
- iSCSI
- IPP / LPD / JetDirect
- EPMD
- distcc
- Docker Registry (may be a subsection of Docker API/registry exposure if distinct content is limited)
- MSSQL Browser / SQL Server discovery (link from MSSQL; decide separate page only if content warrants it)
- WBEM / WS-Man adjacent management interfaces

## Specialized — discoverable, not first-wave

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
- SAPRouter and SAP services
- IBM MQ
- NDMP
- GlusterFS
- Bitcoin/P2P services
- TiDB and less common database services
- Vendor-specific backup, storage, firewall and management interfaces
- Printer/device-specific management protocols
- Legacy Apple Filing Protocol (AFP)
- Legacy r-services and Finger/Ident where practical testing material exists

## Separate domains or linked topics — not generic service pages

- Individual web applications/CMS/frameworks (WordPress, Drupal, Grafana UI, Jenkins UI, etc.) belong in Web Security or product-specific Web topics, linked from HTTP.
- AD attack techniques belong in Active Directory; generic LDAP/Kerberos protocol facts remain in Services & Ports.
- SFTP is not a separate FTP service/port; it is an SSH subsystem.
- Dynamic RPC endpoints should not be represented as one fixed port.
- Port numbers alone do not justify a dedicated article.
- Generic HTTP-based admin interfaces should not each become service-family categories; create product pages only when distinct security-testing content exists.

## Dedicated-page decision rule

Create a dedicated page when at least one applies:

- commonly encountered service with meaningful enumeration/testing steps;
- distinct protocol behavior, authentication or access-control checks;
- recognizable attack surface and useful tools/commands;
- specialized protocol with meaningful security-testing material;
- users are likely to search for it by service/port name.

Otherwise keep it as a section, related link or grouped index entry until sufficient content exists.

## Promotion/demotion

Promote a topic when repeated appearance in labs/assessments, independent testing workflows, authoritative references and user lookup value justify it.

Keep a topic grouped when it has little standalone testing content or duplicates another canonical page. Priority can change as actual usage and content coverage become clearer.
