---
title: Tools in the library
description: Every tool the library explains, what it is for, and how many commands it has.
editions: both
version: 0.1.0-beta.77
---

The library explains 112 tools and subjects, with 540 commands. Each command says what it does and what each option means. To find one by the task instead, press Ctrl+Shift+K and type what you want to do.

:::caution
Many of these tools act on other systems. Use them only on systems you own, or have written permission to test. [Authorized use](/trust/authorized-use/) says what that means.
:::

## Network scanning

| Tool | What it is for | Commands |
| --- | --- | --- |
| Nmap | Scan networks; discover hosts, ports and services | 38 |
| Masscan | A very fast port scanner that sweeps large networks in little time | 4 |
| Netdiscover | Discovers live hosts on the local network using ARP requests | 3 |
| RustScan | A very fast port scanner that hands results to Nmap for detailed scanning | 3 |
| arp-scan | Quickly discovers local-network hosts using ARP packets | 2 |
| fping | Pings many hosts at once, faster than ping for large ranges | 2 |

## Passwords

| Tool | What it is for | Commands |
| --- | --- | --- |
| Hashcat | Crack hashes using your CPU or GPU | 31 |
| Hydra | Test password strength against network login services | 10 |
| John the Ripper | Crack hashes on the CPU, and convert many file types into crackable hashes | 10 |
| Medusa | A fast, parallel password-guessing tool supporting many protocols | 3 |
| Crunch | Generates custom wordlists by length, character set, and pattern | 3 |
| hashid | Identifies a hash type so you know how to crack it | 3 |
| CeWL | Builds a wordlist from a site's content, useful for target-specific guessing | 3 |
| fcrackzip | Cracks a zip archive's password | 2 |
| PDFCrack | Cracks a PDF file's password | 2 |
| Name-That-Hash | Identifies a hash type precisely and suggests how to crack it, newer than hashid | 2 |

## Web discovery

| Tool | What it is for | Commands |
| --- | --- | --- |
| Gobuster | Discovers directories, files and subdomains by trying a wordlist of names | 6 |
| SQLMap | Tests web sites for SQL injection flaws, and extracts data during authorized testing | 8 |
| Nikto | Scans web servers for risky settings, known files, and outdated versions | 6 |
| ffuf | A fast tool for trying a wordlist against a web site. The keyword FUZZ marks what you want to try | 6 |
| WPScan | Scans WordPress sites for plugins, themes, users and known vulnerabilities | 6 |
| Dirb | Scans a website for hidden folders and files using a wordlist | 3 |
| WhatWeb | Fingerprints websites: server, language, CMS, and plugins | 3 |
| Wafw00f | Detects whether a site is behind a web application firewall (WAF) and which one | 3 |
| feroxbuster | Fast content discovery that recurses into the paths it finds automatically | 3 |
| Nuclei | Scans sites for known vulnerabilities using ready, updated templates | 4 |
| Katana | A fast web crawler that discovers links and paths from pages and JavaScript files | 2 |
| Wfuzz | Tries the wordlist in place of FUZZ in the request to reveal what is hidden | 2 |
| Arjun | Discovers hidden HTTP parameters on a page | 2 |
| Commix | Tests for and exploits command-injection flaws in web applications | 2 |
| Dalfox | Scans sites for XSS flaws, quickly | 2 |
| GoSpider | Crawls a site and collects its links and assets, fast | 2 |
| hakrawler | Quickly gathers a site's links from a starting point | 2 |
| httpx | Probes hosts and shows their status, titles and the technologies they use | 2 |

## Exploitation & C2

| Tool | What it is for | Commands |
| --- | --- | --- |
| Metasploit (msfvenom) | Generates Metasploit payloads in various formats for authorized penetration testing | 6 |
| SearchSploit | Searches the Exploit-DB archive stored on your machine for known exploits | 6 |
| msfconsole | The well-known exploitation framework: launch the console, its database, and run scripts | 5 |
| NetExec | The swiss army knife for Windows networks: SMB/WinRM enumeration and authentication (successor to CrackMapExec) | 4 |
| Evil-WinRM | Opens a Windows shell over WinRM, with file upload and download | 3 |
| Responder | Poisons LLMNR and NBT-NS and captures login hashes on the network | 3 |
| enum4linux-ng | Gathers SMB and Windows information from a target: users, shares and groups | 3 |
| SMBMap | Lists SMB shares and the access to them, and browses them | 3 |

## Networking

| Tool | What it is for | Commands |
| --- | --- | --- |
| Netcat | A simple tool that reads and writes over the network: connect, listen, transfer files, and scan ports | 6 |
| tcpdump | Captures and analyzes network packets from the terminal, with filters and pcap files | 5 |
| socat | Relays between two endpoints: listen, connect, forward, and stable shells | 4 |
| tshark | The terminal version of Wireshark for capturing and analyzing packets with strong display filters | 4 |
| ngrep | Searches for text inside live network traffic or a capture file | 2 |
| tcpflow | Reassembles TCP sessions from a capture file into readable files | 2 |

## Wireless

| Tool | What it is for | Commands |
| --- | --- | --- |
| Aircrack-ng | A toolkit for auditing WiFi security: capturing the handshake and cracking the password | 7 |
| Wifite ¹ | An automated Wi-Fi attack tool: it picks targets and runs attacks automatically | 4 |
| Reaver ¹ | Attacks the WPS weakness in routers to recover the WPA key | 3 |
| bettercap | An all-in-one framework for network and wireless attacks: recon, MITM, and sniffing | 3 |
| Kismet ¹ | A passive Wi-Fi detector and sniffer with a web interface for monitoring | 2 |

## Reconnaissance

| Tool | What it is for | Commands |
| --- | --- | --- |
| Subfinder | Collects a domain's subdomains from passive public sources, without touching the target | 2 |
| dnsx | A fast DNS tool that checks which hosts are live and resolves their records | 1 |
| theHarvester | Gathers emails, subdomains and names from public sources | 2 |
| Sherlock | Searches for a username across hundreds of sites | 2 |
| DNSRecon | Reconnoiters a domain's DNS records and looks for its subdomains | 3 |
| Amass | Maps a target's subdomains from many sources | 2 |

## Forensics

| Tool | What it is for | Commands |
| --- | --- | --- |
| ExifTool | Reads the metadata of any file and extracts what is hidden in it | 5 |
| Binwalk | Finds files embedded inside another file and extracts them | 4 |
| Foremost | Recovers files from a disk image or raw file by their type signatures | 2 |
| Sleuth Kit | Tools to examine filesystems and recover deleted files from disk images | 4 |
| YARA | Searches files for patterns described by written rules | 3 |
| pdf-parser | Breaks a PDF into its objects to reveal what is hidden in it | 4 |
| bulk_extractor | Extracts emails, URLs and card numbers from a raw image without reading the filesystem | 1 |
| Scalpel | Carves files from a raw image by their type signatures, an alternative to foremost | 1 |
| TestDisk | Recovers lost partitions and deleted files from a disk or image | 2 |
| Volatility 3 | Analyzes memory images and reveals processes, connections and injected code | 5 |

## Crypto & stego

| Tool | What it is for | Commands |
| --- | --- | --- |
| Steghide | Hides data inside JPEG images and audio files, and extracts it with a passphrase | 4 |
| Stegseek | Cracks a steghide passphrase very fast from a wordlist | 2 |
| Stegsnow | Hides a message in the trailing whitespace of a text file | 2 |
| ZBar | Reads QR codes and barcodes from images | 2 |
| OpenSSL | Tools for encryption, encoding, hashing, and reading keys and certificates | 5 |
| zsteg | Detects hidden data in PNG and BMP images, the first tool to start with | 3 |
| xortool | Analyzes XOR-encrypted data and guesses the key length and the key itself | 2 |
| RsaCtfTool | Attacks weak RSA keys and recovers the private key or decrypts the data | 2 |

## Reverse engineering

| Tool | What it is for | Commands |
| --- | --- | --- |
| radare2 | A framework to disassemble, analyze and patch programs | 4 |
| GDB | A debugger that runs a program step by step and reads its memory | 4 |
| checksec | Shows which protections are enabled in a program | 1 |
| ltrace | Traces the library calls a program makes while it runs | 2 |
| strace | Traces the system calls a program makes | 3 |
| Ghidra | A powerful graphical suite to disassemble programs and rebuild them into readable pseudo-code | 2 |
| UPX | Unpacks UPX-packed programs so they can be analyzed | 2 |
| Apktool | Decodes an Android app into its resources and smali code, and rebuilds it | 2 |
| dex2jar | Converts an APK into a jar that Java decompilers can open | 1 |
| JADX | Rebuilds an Android app into readable Java code | 2 |
| Binutils | Core tools to analyze binaries: disassembly, symbols, headers and strings | 4 |

## Binary exploitation

| Tool | What it is for | Commands |
| --- | --- | --- |
| pwntools | A framework for writing binary exploits, with fast command-line helpers | 4 |
| ROPgadget | Finds ROP gadgets inside a program to build exploit chains | 3 |
| Ropper | Finds ROP gadgets and program information, an alternative to ROPgadget | 3 |
| seccomp-tools | Reads a program's seccomp rules to see which system calls are allowed | 1 |
| one_gadget | Searches libc for a single call that spawns a shell directly | 1 |

## System basics

| Tool | What it is for | Commands |
| --- | --- | --- |
| Files | Everyday file and folder commands: list, read, copy, move, delete, and permissions | 16 |
| System | Navigation, system info, processes, disk usage, and package management | 17 |
| Network | Core network commands: addresses, routes, connectivity, ports, DNS, and downloads | 14 |
| Text | Commands to search inside text and to process, sort, and count it | 11 |
| Archive | Compress and extract files: tar, gzip, and zip | 9 |
| Remote | Connect to remote machines and move files over SSH: ssh, scp, and rsync | 8 |
| Services | Manage system services, logs, and scheduled jobs: systemctl, journalctl, and crontab | 11 |
| Git | Version control with Git: clone, save changes, branches, and history | 11 |
| Users | Manage users, groups, passwords, and privileges | 9 |
| Disk | Disks, partitions, and mounting: lsblk, mount, and fdisk | 7 |
| Monitor | Watch the machine live: processes, open files, ports, and system state | 7 |
| Docker | Manage containers and images with Docker: run, exec, images, and logs | 10 |
| Data | Inspect, encode, and fingerprint data: file, strings, base64, and sha256sum | 8 |
| Env | Environment variables, aliases, and shell setup: env, export, and alias | 8 |
| Firewall | Firewall and port control: ufw and iptables | 6 |
| Process | Advanced process control: find, kill, background, and priority | 7 |
| Python | Run Python, manage packages and virtual environments, and a quick file server | 7 |
| Editors | Edit files from the terminal: nano and vim | 5 |
| Tmux | Terminal sessions that keep running even if you disconnect, with splits and windows | 5 |

## Notes

¹ This tool listens to wireless networks and needs a card in monitor mode. Kali on Windows has no access to such a card, so setup leaves it out there.

If a tool is not installed in your Kali, the app says so and offers to type its install command. If the library lacks a tool, [add it yourself](/use/own-tools/).
