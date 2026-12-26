---
title: Strategies and risk levels
description: What a scan runs, what starts each part, and what waits for you.
editions: both
version: 0.1.0-beta.78
---

[Smart automation](/use/scan/) runs strategies. Each one waits for something, such as the discovery of a web server, and then runs its steps on it.

## The strategies that come with the app

| Strategy | What it does | It starts when | At first |
| --- | --- | --- | --- |
| Host discovery | Finds live hosts in the network ranges of the scope | The scan starts, for networks | On |
| Port and service scan | Scans the ports of every host found, as many as the scan depth sets, and identifies services and versions | A host is found | On |
| Web discovery | Identifies the web server's technologies and discovers common paths | A web server is found | On |
| Web vulnerability triage | Picks nuclei templates from the technologies detected on the server, at the request rate of the scan depth | A web server is found | Off |
| ZAP baseline scan | Crawls the web application within the scope and analyses the responses without sending attacks | A web server is found | Off |
| ZAP full scan | Crawls the application, then runs an active scan that sends test payloads. Requires approval | A web server is found | Off |
| SMB enumeration | Collects shares and users that are available without a password | A port is found: 139, 445 | On |
| Remote login surface | Reads FTP, SSH and Telnet banners and settings. Tries no password | A port is found: 21, 22, 23 | On |
| DNS enumeration | Collects DNS records and registration details for the scope's domains | The scan starts, for domains | On |
| TLS configuration check | Checks protocols, ciphers and the certificate of HTTPS services | A port is found: 443, 8443 | On |
| Subdomain discovery | Collects subdomains from passive public sources without touching the target. Each one found is scanned as a host | The scan starts, for domains | On |
| Web crawl | Crawls the site to discover links and paths from pages and scripts, to a limited depth. Opt-in | A web server is found | Off |
| NFS share enumeration | Lists the folders an NFS server exports. Read-only; mounts nothing | A port is found: 111, 2049 | On |
| SNMP enumeration | Reads system information available over SNMP with the public community via nmap scripts. Read-only | A port is found: 161 | On |

Turn one on or off in the panel of smart automation. To change one, copy it first: [Write a strategy](/use/write-a-strategy/).

## The levels of risk

| Level | What belongs to it | By itself, or not |
| --- | --- | --- |
| Passive | Looking up a name, or work on files you already have | Runs |
| Safe | Finding hosts, ports, services and pages | Runs inside your scope |
| Intrusive | Tests for weaknesses, which send unusual requests | Asks once for each strategy in a scan |
| Dangerous | Guessing passwords, which can lock accounts | Stays off until you allow dangerous steps, then asks each time |
| Denial of service | Flooding a target | Never runs |

This is how it works in **Automatic**. With **With my approval**, every step waits for you.

The app sets the level from the program and its options. If a strategy claims a lower one, the higher level counts. A program that the app does not know counts as intrusive.

## Limits of a scan

- At most two steps run at a time, and one for each host.
- A strategy runs once for each target.
- The scan ends by itself after 5 failures in a row, or when the time of its depth is over.
