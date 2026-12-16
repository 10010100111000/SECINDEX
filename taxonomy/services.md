# Services & Ports Taxonomy

Status: reviewed draft v2. This is the service-family taxonomy. Priority tiers and the initial port shortlist are maintained separately in [service-priorities.md](service-priorities.md) and [port-index.md](port-index.md).

## 1. Scope and lookup model

This domain answers two questions:

1. I found a port: what service might be present, and where is its quick-reference page?
2. I know the service: how do I identify it, enumerate it, validate relevant weaknesses and follow useful testing paths?

The homepage supports both: a compact port/service index first, then service-family navigation.

A port number is not proof of the running service. A service can use multiple ports/transports, and services may run on non-default ports. Keep port assignments as metadata, not as service identity.

## 2. Homepage structure

### Primary: port and service index

- Sort by port where a registered/default port is meaningful.
- Show port, transport and concise service name; no explanatory paragraphs in each cell.
- Search by port, service name, protocol and aliases.
- Allow TCP/UDP filtering.
- Support multiple port entries/transports per service.
- Distinguish registered ports from common observed ports and product-specific defaults.
- Link each service to one canonical page.

### Secondary: browse by service family

Display concise family headings and service-name links. Do not make the homepage a long catalogue of descriptions.

### Coverage tiers

- **Core:** common in general penetration tests and labs; prominent index placement and dedicated page.
- **Extended:** enterprise/infrastructure services; dedicated page where meaningful, otherwise grouped until content exists.
- **Specialized:** OT/ICS, telecom, storage, vendor-specific management and niche protocols; discoverable without dominating the default index.

These are editorial priority tiers, not severity ratings.

## 3. Proposed left taxonomy

Use [service-priorities.md](service-priorities.md) to distinguish Core, Extended and Specialized entries. Use [port-index.md](port-index.md) for the initial port shortlist and its verification status.

### A. File Transfer & File Sharing
- FTP
- TFTP
- SMB / CIFS
- NFS
- Rsync
- WebDAV
- AFP (specialized/legacy)
- SFTP (SSH subsystem; link to SSH rather than imply a separate default port)

### B. Remote Access & Remote Management
- SSH
- Telnet
- RDP
- VNC
- WinRM
- Legacy r-services: rlogin, rsh, rexec
- X11
- ADB (Android Debug Bridge; specialized device/debug interface)

### C. Name Resolution & Network Infrastructure
- DNS
- mDNS / DNS-SD
- NetBIOS Name Service
- LLMNR / NBT-NS
- DHCP
- SNMP
- NTP
- IPsec / IKE
- SOCKS proxy
- HTTP proxy (e.g. Squid)
- SSDP / UPnP
- WS-Discovery

### D. Directory, Authentication & RPC
- LDAP / LDAPS
- Kerberos
- MSRPC / DCE-RPC
- RPCBind / Portmapper
- RADIUS
- TACACS+
- Ident
- Netlogon / secure channel (AD-specific details link to Active Directory)

### E. Web Protocols & Application Interfaces
- HTTP / HTTPS
- HTTP/2 and HTTP/3 (protocol notes linked to HTTP; HTTP/3 uses QUIC/UDP)
- FastCGI
- AJP
- RTSP
- SIP / VoIP (dedicated communications family if coverage grows)

Boundary:
- HTTP protocol and network-service checks live here.
- IIS, Apache, Nginx, Tomcat, Jenkins, Grafana, Kibana, Zabbix, WordPress and other products/frameworks are not all peer “services”. Their web application or product-specific security testing belongs in Web Security or a product-specific topic linked from HTTP.
- AJP and FastCGI remain separate entries because they expose distinct network-facing interfaces.

### F. Databases, Caches & Search
- MSSQL
- MySQL / MariaDB
- PostgreSQL
- Oracle TNS
- MongoDB
- Redis
- Memcached
- Elasticsearch
- CouchDB
- Cassandra
- InfluxDB
- HSQLDB
- TiDB / cloud database variants where justified

### G. Mail & Messaging
- SMTP / SMTPS / Submission
- POP3 / POP3S
- IMAP / IMAPS
- IRC
- AMQP / RabbitMQ
- MQTT
- IBM MQ and other enterprise brokers when supported by content

### H. Development, Build, Source Control & Orchestration
- Git services
- Subversion
- Docker Engine API
- Docker Registry
- Kubernetes API
- Helm/Tiller (legacy/version-specific; do not imply current default deployment)
- JMX / Java RMI
- Erlang EPMD
- Debug interfaces such as JDWP and GDB server

### I. Monitoring, Management & Backup
- Prometheus
- Grafana
- Zabbix
- Splunk / Splunkd
- IPMI
- NDMP
- Backup and storage management interfaces where meaningful testing content exists

### J. Printing, Storage & Device Services
- IPP
- LPD
- JetDirect / raw printing
- iSCSI
- GlusterFS

### K. OT / ICS & Industrial Protocols (specialized)
- Modbus
- DNP3
- IEC 60870-5-104
- IEC 61850 MMS
- OPC UA
- EtherNet/IP
- BACnet
- PROFINET

Keep this specialized family discoverable but separate from common office IT services.

## 4. Important classification decisions

### SMB and NetBIOS are related, not identical
Keep SMB/CIFS as the file-sharing topic. Keep NetBIOS name/session services as a separate network-infrastructure topic. Cross-link legacy SMB/NetBIOS behavior without merging protocol behavior or port metadata.

### LDAP and Kerberos have two entry contexts
- Generic service discovery, port/protocol facts and basic enumeration: Services & Ports.
- Domain objects, domain authentication attacks, tickets, delegation and AD attack paths: Active Directory.
Use canonical pages and cross-links; do not duplicate protocol content.

### SOCKS protocol vs proxy use
- Generic SOCKS protocol facts, service identification and a discovered SOCKS listener may be covered here when there is meaningful service-testing content.
- Creating and using a SOCKS proxy to reach otherwise inaccessible networks belongs in Internal Network.
- Proxychains, Chisel and Ligolo-ng command options belong in Tools; relevant setup commands remain visible in Internal Network articles.

### HTTP is a service/protocol, not a bucket for every web product
The HTTP page covers protocol-level checks and the transition into Web Security. Product/framework pages (IIS, Apache, Nginx, Tomcat, Jenkins, Grafana, etc.) should be linked from Web Security or product-specific topics, not listed as peer protocol services.

### SFTP is not FTP
SFTP is an SSH file-transfer subsystem and normally uses SSH transport, not FTP control/data ports. Link it from SSH and file-transfer indexes.

### UDP and TCP must be modeled separately
DNS, SNMP, IPsec/IKE and HTTP/3 have transport-specific behavior. Never display a bare port where transport ambiguity matters.

### RPC is a family, not one simple fixed service
MSRPC/DCE-RPC uses endpoint mapping and dynamic endpoints in addition to well-known endpoints. RPCBind/Portmapper is a separate service.

### Protocol, implementation and product distinctions
A protocol (LDAP), a service implementation (OpenLDAP) and a product web interface are different content concepts. Link them, but do not conflate their metadata or page titles.

## 5. Dedicated page decision criteria

Create a dedicated page when at least one condition is met:

- commonly encountered network service with meaningful enumeration/testing steps;
- distinct protocol behavior, authentication or access-control checks;
- recognizable attack surface and useful tools/commands;
- specialized protocol with meaningful security-testing material;
- users are likely to search by service or port name.

Do not create a page solely because a port is registered. Rare ports with no meaningful testing content may remain in the port index or be grouped until content justifies a page.

## 6. Service article structure

No fixed outline. Select only applicable sections:

- Port / transport / protocol facts
- Identification and fingerprinting
- Unauthenticated or anonymous access, if applicable
- Enumeration targets and commands
- Authenticated enumeration, if applicable
- Configuration weaknesses and vulnerability checks
- Exploitation or follow-on access, if relevant
- Related tools, product pages and adjacent protocols

The right TOC must use concrete operation/topic headings. Do not add generic “result interpretation” sections to every service.

## 7. Evidence and reference alignment

### HackTricks Network Services Pentesting

The current HackTricks src/SUMMARY.md has a dedicated Network Services Pentesting section. It includes common services such as FTP, SSH, Telnet, SMTP, DNS, Kerberos, POP, RPCBind, NTP, MSRPC, NetBIOS, SMB, IMAP, SNMP, LDAP, IPsec/IKE, Modbus, r-services, printing, Rsync, SOCKS, Java RMI, MSSQL, Oracle, PPTP, MQTT, SSDP/UPnP, NFS, Docker, Squid, iSCSI, SAPRouter, MySQL, RDP, distcc, Subversion, EPMD, OPC UA, Docker Registry, mDNS, PostgreSQL, Kibana, AMQP, VNC, CouchDB, WinRM, OMI, X11, Redis, AJP, InfluxDB, Splunk, FastCGI, HSQLDB, Cassandra, JetDirect, Elasticsearch, Memcached, RabbitMQ management, DNP3, GlusterFS, MongoDB and specialized protocols.

HackTricks nests focused subtopics under some services (e.g. SMB rpcclient enumeration, MSSQL user types, SNMP vendor/RCE topics, FTP bounce topics). This supports keeping a service as the main page and linking only independently useful subtopics where appropriate.

Source: https://github.com/HackTricks-wiki/hacktricks/blob/master/src/SUMMARY.md

### Nmap

Nmap explicitly warns that port-to-service mappings are probabilistic: services can run on unusual ports, and multiple services can share port numbers. Version detection probes services to identify protocol, application, version and sometimes CPE. UDP scanning has its own ambiguity (open|filtered) and should not be treated as TCP with a different flag.

Sources:
- https://nmap.org/book/man-port-scanning-techniques.html
- https://nmap.org/book/man-version-detection.html
- https://nmap.org/book/vscan.html

### IANA

IANA's Service Name and Transport Protocol Port Number Registry distinguishes transport protocols and registered port assignments. Use it to verify registered service names/ports, not as a list of penetration-testing topics or proof of what is running.

Sources:
- https://www.iana.org/assignments/service-names-port-numbers
- https://www.rfc-editor.org/rfc/rfc6335

## 8. Review checklist before approval

- [ ] Validate each family against user lookup behavior.
- [ ] Verify port/transport mappings against IANA and current vendor/protocol references.
- [ ] Check Nmap service identification behavior where it affects scanning examples.
- [ ] Decide which specialized families are initial scope versus later expansion.
- [ ] Ensure Web products/frameworks are not incorrectly mixed into protocol services.
- [ ] Ensure AD-specific attack content is linked, not duplicated.
- [ ] Identify missing high-value services from public pentest references.
- [ ] Mark each topic Core, Extended or Specialized.
- [ ] Approve dedicated-page versus grouped-entry decisions.

## 9. Review status

This v2 is a source-informed proposal, not final approval. The port-index dataset and each individual port/transport assignment still require structured verification before implementation.


## 10. Service article writing pattern

Use HackIndex's useful phase-oriented pattern as an editorial guide, not as a rigid template to copy. A service page should help the reader move from identifying the service to checking its security and understanding what access reveals.

Recommended high-level flow (include only phases that fit the service):

1. **Basic Information** — purpose, common implementations, ports/transports, protocol variants and important caveats.
2. **Enumeration** — identify the service, inspect banners/capabilities, query unauthenticated information, and enumerate objects or features.
3. **Vulnerability Discovery** — validate weak authentication, insecure transport, exposed functions, configuration mistakes and relevant version-specific issues.
4. **Exploitation** — show a concrete authorized validation or access path when one exists; avoid generic brute-force sections when the service does not justify them.
5. **Post-Exploitation / Follow-on (optional)** — include only when the service has concrete, service-specific follow-on operations. Do not add a generic post-exploitation section to services that do not have one.

Do not force every service to contain all five phases; Post-Exploitation is optional and often unnecessary. A short protocol with only a useful enumeration path may need only Basic Information and Enumeration. A database or directory service may need several distinct authenticated and unauthenticated paths.

Within each phase:
- Use operation-specific headings that make the right TOC actionable.
- Give a short sentence explaining what the command checks, then the minimum useful command.
- Explain only parameters that materially affect the command; link full tool syntax to Tools.
- Show native and external-tool alternatives together when they answer the same task.
- State prerequisites, authentication state, transport/TLS state and expected evidence where relevant.
- Distinguish a discovery clue from a confirmed vulnerability or successful access.
- Include safe handling notes for state-changing commands (e.g. delete, write, reset, send) and explicitly identify non-destructive enumeration alternatives.
- Link related techniques to their canonical pages instead of duplicating whole attack procedures.

The service article's phase flow should remain visible in the content, but its right-side TOC must use concrete operations (for example, “读取 CAPA 能力列表” rather than “高频命令”).
