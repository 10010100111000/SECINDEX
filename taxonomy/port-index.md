# Port Index — Initial Candidate Set

Status: **reviewed candidate dataset v2**. This is a practical pentest navigation shortlist, not a complete or fully verified port database. The transport corrections below are based on a first-pass comparison with IANA and Nmap service data; every row still needs source metadata before production use.

## Display model

The homepage should show only:
- port number;
- transport protocol;
- concise service name;
- link to the canonical service topic.

No descriptions or verbose metadata in the quick-select grid.

Internally retain:
- IANA service name and registration status;
- transport;
- common operational usage;
- source URL;
- whether the port is a default, alternate, dynamic or product-specific port;
- verification date and verification status.

Do not infer the service identity from the port number. The same port can have multiple registered names or real-world uses, and the same service can run on a non-standard port.

## Core candidates

| Port | Transport shown | Service/topic | Editorial note |
|---:|---|---|---|
| 20 | TCP | FTP-DATA | FTP data channel; actual data connection depends on active/passive mode |
| 21 | TCP | FTP | Control channel |
| 22 | TCP | SSH | SFTP is an SSH subsystem, not FTP |
| 25 | TCP | SMTP | Mail transfer |
| 53 | TCP / UDP | DNS | Both transports are operationally important |
| 80 | TCP | HTTP | HTTP/3 is QUIC over UDP/443, not UDP/80 |
| 88 | TCP / UDP | Kerberos | AD-specific attacks belong in Active Directory |
| 110 | TCP | POP3 | POP3S: TCP/995 |
| 111 | TCP / UDP | RPCBind / Portmapper | RPC service discovery; dynamic service ports may follow |
| 123 | UDP | NTP | Normal operational transport is UDP |
| 135 | TCP | MSRPC endpoint mapper | Dynamic RPC endpoints also matter |
| 137 | UDP | NetBIOS Name Service | NetBIOS name service |
| 138 | UDP | NetBIOS Datagram Service | NetBIOS datagram service |
| 139 | TCP | NetBIOS Session Service | Legacy SMB over NetBIOS |
| 143 | TCP | IMAP | IMAPS: TCP/993 |
| 161 | UDP | SNMP | Query/management requests |
| 162 | UDP | SNMP Trap | Trap/inform receiver role |
| 389 | TCP / UDP | LDAP | TCP LDAP; UDP includes connectionless LDAP/CLDAP use cases |
| 443 | TCP | HTTPS | QUIC/HTTP/3 commonly uses UDP/443; show separately in protocol metadata if desired |
| 445 | TCP | SMB | Direct-hosted SMB |
| 465 | TCP | SMTPS / Submission over TLS | Common implicit-TLS submission endpoint |
| 587 | TCP | SMTP Submission | Message submission |
| 636 | TCP | LDAPS | LDAP over TLS; operational quick reference is TCP |
| 993 | TCP | IMAPS | Implicit TLS |
| 995 | TCP | POP3S | Implicit TLS |
| 1433 | TCP | MSSQL | Database engine; SQL Browser discovery is commonly associated with UDP/1434 |
| 1521 | TCP | Oracle TNS Listener | Common default |
| 2049 | TCP / UDP | NFS | Transport and NFS version/context matter |
| 2375 | TCP | Docker API | Plain-text Docker REST API; dangerous if exposed |
| 2376 | TCP | Docker API TLS | TLS-protected Docker API |
| 3306 | TCP | MySQL / MariaDB | Common default |
| 3389 | TCP / UDP | RDP | TCP and UDP transports may be used |
| 5432 | TCP | PostgreSQL | Common default |
| 5900 | TCP | VNC / RFB | Display number affects port |
| 5985 | TCP | WinRM HTTP (WS-Man) | IANA service name: wsman |
| 5986 | TCP | WinRM HTTPS (WS-Man) | IANA service name: wsmans |
| 6379 | TCP | Redis | Common default |
| 8009 | TCP | AJP | Apache JServ Protocol; not HTTP |
| 8080 | TCP | HTTP alternate | Common alternate web port; not a unique service identity |
| 8443 | TCP | HTTPS alternate | Common alternate; product-dependent |
| 9200 | TCP | Elasticsearch HTTP API | Common default |
| 11211 | TCP / UDP | Memcached | Verify deployment and transport |

## Extended and specialized candidates

| Port | Transport shown | Service/topic | Priority / note |
|---:|---|---|---|
| 43 | TCP | WHOIS | Extended |
| 49 | TCP / UDP | TACACS+ | Extended; confirm deployment/version |
| 69 | UDP | TFTP | Extended |
| 79 | TCP | Finger | Legacy/extended |
| 113 | TCP | Ident / Auth | Legacy/extended |
| 119 | TCP | NNTP | Extended |
| 500 | UDP | IKE / IPsec | Extended |
| 502 | TCP | Modbus | Specialized OT/ICS |
| 512 | TCP | rexec | Legacy r-services |
| 513 | TCP | rlogin | Legacy r-services |
| 514 | TCP / UDP | rsh / syslog | Different protocols by transport; do not combine into one service page |
| 548 | TCP | AFP | Legacy/specialized |
| 554 | TCP / UDP | RTSP | Extended; implementation-specific |
| 623 | UDP | IPMI RMCP | Extended |
| 631 | TCP | IPP | Extended printing service |
| 873 | TCP | Rsync | Extended |
| 989 | TCP | FTPS-DATA | Explicit FTPS data; distinguish from FTP |
| 990 | TCP | FTPS | Implicit FTPS control |
| 1099 | TCP | Java RMI Registry | Extended |
| 1434 | UDP | MSSQL Browser | SQL Server instance discovery; separate from database TCP/1433 |
| 1521 | TCP | Oracle TNS | Core; listed above |
| 1723 | TCP | PPTP | Legacy VPN |
| 1883 | TCP | MQTT | Extended |
| 1900 | UDP | SSDP / UPnP | Extended |
| 2049 | TCP / UDP | NFS | Core; listed above |
| 2377 | TCP | Docker Swarm management | Product-specific infrastructure service |
| 2379 | TCP | etcd client API | Infrastructure service; exposure can be sensitive |
| 2380 | TCP | etcd peer traffic | Infrastructure service |
| 3128 | TCP | Squid proxy | Extended |
| 3268 | TCP | LDAP Global Catalog | AD-related |
| 3269 | TCP | LDAP Global Catalog over TLS | AD-related |
| 3690 | TCP | Subversion | Extended |
| 4369 | TCP | Erlang EPMD | Extended |
| 4789 | UDP | VXLAN | Overlay networking; not a conventional application service |
| 4840 | TCP | OPC UA | Specialized OT/ICS |
| 5000 | TCP | Docker Registry / application-specific HTTP | Context-dependent; do not infer service from port alone |
| 5353 | UDP | mDNS | Extended |
| 5671 | TCP | AMQP over TLS | Extended |
| 5672 | TCP | AMQP | Extended |
| 5800 | TCP | VNC over HTTP | Implementation-dependent |
| 5984 | TCP | CouchDB | Extended |
| 5988 | TCP | WBEM HTTP | Management interface |
| 5989 | TCP | WBEM HTTPS | Management interface |
| 6000 | TCP | X11 | Extended |
| 8009 | TCP | AJP | Core; listed above |
| 8086 | TCP | InfluxDB | Extended |
| 8089 | TCP | Splunkd management | Extended |
| 8443 | TCP | HTTPS alternate | Common alternate; listed above |
| 9000 | TCP | Product-specific / FastCGI in some deployments | Do not label as universally FastCGI |
| 9042 | TCP | Cassandra native transport | Extended |
| 9100 | TCP | JetDirect / raw printing | Extended |
| 15672 | TCP | RabbitMQ Management UI | Product web interface; cross-link to Web |
| 20000 | TCP / UDP | DNP3 | Specialized OT/ICS |
| 44818 | TCP / UDP | EtherNet/IP | Specialized OT/ICS |
| 47808 | UDP | BACnet | Specialized OT/ICS |

## Corrections made in this review

The previous candidate table contained several ambiguous or misleading transport labels. The following distinctions are now explicit:

- POP3/110 and IMAP/143 are displayed as TCP; do not copy Nmap's UDP frequency entries as normal operational transport.
- SNMP/161 and SNMP Trap/162 are displayed as UDP for the common quick-reference index.
- LDAP/389 supports TCP and connectionless UDP use cases; the page should distinguish LDAP from CLDAP behavior.
- LDAPS/636 is shown as TCP for the operational quick-reference entry.
- MSSQL/1433 is shown as TCP. UDP/1434 is the separate SQL Server Browser discovery entry.
- WinRM/5985 and 5986 are identified by the IANA service names wsman and wsmans.
- Port 9000 is not labeled as universally FastCGI.
- HTTP alternate ports such as 8080 and 8443 are labeled as common conventions, not unique protocol assignments.
- FTP data/control behavior and FTPS ports are kept distinct.

## Verification sources

### IANA Service Name and Transport Protocol Port Number Registry
https://www.iana.org/assignments/service-names-port-numbers

IANA registry pages consulted in this review:
- Kerberos/88: https://www.iana.org/assignments/service-names-port-numbers?search=kerberos
- LDAP/389: https://www.iana.org/assignments/service-names-port-numbers?search=ldap
- LDAPS/636: https://www.iana.org/assignments/service-names-port-numbers?search=ldaps
- Docker/2375 and Docker TLS/2376: https://www.iana.org/assignments/service-names-port-numbers?search=2375
- WS-Man/5985 and WSMANS/5986: https://www.iana.org/assignments/service-names-port-numbers?search=5986

### Nmap service database
https://github.com/nmap/nmap/blob/master/nmap-services

Nmap service names and frequency data are useful as a practical scanning reference, but they are not a substitute for IANA registration or proof of the service actually running.

### Nmap documentation
- Port scanning techniques: https://nmap.org/book/man-port-scanning-techniques.html
- Service/version detection: https://nmap.org/book/man-version-detection.html
- Version detection details: https://nmap.org/book/vscan.html

## Remaining verification work

- [ ] Verify all rows against a current IANA CSV/XML snapshot.
- [ ] Record registry service names separately from common product/service labels.
- [ ] Verify protocol-specific default ports against vendor/protocol documentation.
- [ ] Decide how the homepage displays TCP/UDP pairs and multiple transports without clutter.
- [ ] Decide whether the initial port grid includes Extended entries by default.
- [ ] Review whether port 80 UDP should appear as an IANA registration fact or be omitted from the practical quick index; do not conflate it with HTTP/3 on UDP/443.
- [ ] Confirm the final Core service list and dedicated-page list.

Do not mark the dataset fully verified until these checks are complete.
