# Port Index — Initial Candidate Set

Status: candidate list, not a verified complete port database. Each row must be checked against the current IANA registry and relevant protocol/vendor references before it is treated as authoritative.

## Display model

The homepage index should show only:
- port number;
- transport protocol;
- concise service name;
- link to canonical service topic.

No descriptions or verbose metadata in the quick-select grid.

Internally retain:
- IANA service name and registration status;
- transport (TCP/UDP/SCTP where relevant);
- common operational usage;
- source URL;
- whether the port is a default, alternate, dynamic, or product-specific port;
- verification date.

## Core candidate ports

| Port | Transport | Service/topic | Notes |
|---:|---|---|---|
| 20 | TCP | FTP-DATA | Active mode data channel; behavior differs with FTP mode |
| 21 | TCP | FTP | Control channel |
| 22 | TCP | SSH | SFTP is an SSH subsystem |
| 23 | TCP | Telnet | Extended priority |
| 25 | TCP | SMTP | Mail transfer |
| 53 | TCP/UDP | DNS | Both transports matter |
| 69 | UDP | TFTP | Extended priority |
| 80 | TCP | HTTP | HTTP/3 is not TCP/80 |
| 88 | TCP/UDP | Kerberos | AD-specific attacks are in AD domain |
| 110 | TCP | POP3 | POP3S commonly uses 995 |
| 111 | TCP/UDP | RPCBind / Portmapper | RPC service discovery |
| 123 | UDP | NTP | Time service |
| 135 | TCP | MSRPC endpoint mapper | Dynamic RPC endpoints also matter |
| 137 | UDP | NetBIOS Name Service | Distinct from SMB |
| 138 | UDP | NetBIOS Datagram Service | Distinct from SMB |
| 139 | TCP | NetBIOS Session Service | Legacy SMB transport context |
| 143 | TCP | IMAP | IMAPS commonly uses 993 |
| 161 | UDP | SNMP | Query operations |
| 162 | UDP | SNMP Trap | Separate trap receiver role |
| 179 | TCP | BGP | Specialized network infrastructure topic |
| 389 | TCP/UDP | LDAP | AD and generic LDAP cross-link |
| 443 | TCP | HTTPS | QUIC/HTTP/3 commonly uses UDP/443 |
| 445 | TCP | SMB | Direct-hosted SMB |
| 465 | TCP | SMTPS | Implicit TLS submission usage; verify service context |
| 500 | UDP | IKE / IPsec | Extended priority |
| 512 | TCP | rexec | Legacy r-services |
| 513 | TCP | rlogin | Legacy r-services |
| 514 | TCP/UDP | rsh / syslog | Different services by transport; do not conflate |
| 587 | TCP | SMTP Submission | Message submission |
| 631 | TCP/UDP | IPP | Printing; extended priority |
| 636 | TCP | LDAPS | LDAP over TLS |
| 873 | TCP | Rsync | Extended priority |
| 993 | TCP | IMAPS | Implicit TLS |
| 995 | TCP | POP3S | Implicit TLS |
| 1433 | TCP | MSSQL | Common default |
| 1521 | TCP | Oracle TNS Listener | Common default |
| 2049 | TCP/UDP | NFS | Transport and version context matter |
| 2375 | TCP | Docker API | Unencrypted remote API; product/version context |
| 2376 | TCP | Docker API TLS | Product-specific API endpoint |
| 3306 | TCP | MySQL / MariaDB | Common default |
| 3389 | TCP/UDP | RDP | UDP transport also used by RDP |
| 5432 | TCP | PostgreSQL | Common default |
| 5900 | TCP | VNC / RFB | Display number affects port |
| 5985 | TCP | WinRM HTTP | Common default |
| 5986 | TCP | WinRM HTTPS | Common default |
| 6379 | TCP | Redis | Common default |
| 8009 | TCP | AJP | Tomcat connector; do not equate with HTTP |
| 8080 | TCP | HTTP alternate / web application | Not one fixed service identity |
| 8443 | TCP | HTTPS alternate | Product-specific/common alternate |
| 9200 | TCP | Elasticsearch HTTP API | Common default |
| 11211 | TCP/UDP | Memcached | Verify deployment and transport |
| 27017 | TCP | MongoDB | Common default |

## Extended/specialized candidate ports

| Port | Transport | Service/topic | Priority |
|---:|---|---|---|
| 43 | TCP | WHOIS | Extended |
| 49 | TCP/UDP | TACACS+ | Extended |
| 79 | TCP | Finger | Extended/legacy |
| 88 | TCP/UDP | Kerberos | Core; listed above |
| 500 | UDP | IKE | Extended |
| 502 | TCP | Modbus | Specialized OT/ICS |
| 548 | TCP | AFP | Specialized/legacy |
| 554 | TCP/UDP | RTSP | Extended |
| 623 | UDP | IPMI RMCP | Extended |
| 873 | TCP | Rsync | Extended |
| 1099 | TCP | Java RMI Registry | Extended |
| 1414 | TCP | IBM MQ | Specialized/enterprise |
| 1883 | TCP | MQTT | Extended |
| 1900 | UDP | SSDP / UPnP | Extended |
| 3128 | TCP | Squid proxy | Extended |
| 3268 | TCP | LDAP Global Catalog | AD-related |
| 3269 | TCP | LDAP Global Catalog SSL | AD-related |
| 3306 | TCP | MySQL | Core; listed above |
| 3690 | TCP | Subversion | Extended |
| 4369 | TCP | Erlang EPMD | Extended |
| 4789 | UDP | VXLAN | Network infrastructure; verify context |
| 4840 | TCP | OPC UA | Specialized OT/ICS |
| 5000 | TCP | Docker Registry / application-specific HTTP | Context-dependent; do not infer service from port alone |
| 5353 | UDP | mDNS | Extended |
| 5432 | TCP | PostgreSQL | Core; listed above |
| 5672 | TCP | AMQP | Extended |
| 5671 | TCP | AMQP over TLS | Extended |
| 5800 | TCP | VNC over HTTP | Implementation-dependent |
| 5984 | TCP | CouchDB | Extended |
| 5985 | TCP | WinRM HTTP | Core; listed above |
| 5986 | TCP | WinRM HTTPS | Core; listed above |
| 6000 | TCP | X11 | Extended |
| 8009 | TCP | AJP | Core; listed above |
| 8086 | TCP | InfluxDB | Extended |
| 8089 | TCP | Splunkd management | Extended |
| 9000 | TCP | FastCGI / application-specific service | Context-dependent; verify service |
| 9042 | TCP | Cassandra native transport | Extended |
| 9100 | TCP | JetDirect / raw printing | Extended |
| 15672 | TCP | RabbitMQ Management UI | Product-specific web interface; link to Web |
| 20000 | TCP/UDP | DNP3 | Specialized OT/ICS |
| 44818 | TCP/UDP | EtherNet/IP | Specialized OT/ICS |
| 47808 | UDP | BACnet | Specialized OT/ICS |

## Verification warnings

- This table is a practical navigation shortlist, not a canonical registry export.
- Some ports are product defaults or common conventions rather than IANA-assigned names.
- Some port numbers have different meanings by transport (e.g. TCP/514 syslog vs UDP/514 syslog; other legacy assignments may also differ).
- Some services use dynamic ports or negotiate additional data channels (e.g. RPC, FTP).
- Some services have multiple common ports (e.g. LDAP/LDAPS/Global Catalog, POP3/POP3S, IMAP/IMAPS, WinRM).
- HTTP/3 uses QUIC over UDP; do not imply that HTTPS is exclusively TCP.
- Nmap's service name lookup is a guess based on its service database until service/version detection obtains stronger evidence.

## Authoritative verification sources

- IANA Service Name and Transport Protocol Port Number Registry: https://www.iana.org/assignments/service-names-port-numbers
- RFC 6335: https://www.rfc-editor.org/rfc/rfc6335
- Nmap port scanning overview: https://nmap.org/book/port-scanning.html
- Nmap service/version detection: https://nmap.org/book/man-version-detection.html
- Nmap service detection: https://nmap.org/book/vscan.html

Do not mark this dataset verified until each row's transport and intended display semantics have been checked.
