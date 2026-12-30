---
title: Privacy
description: What leaves your computer, and when.
---

Version of this document: 2026-12-30. The app shows this same text before first use.

## 1\. Data stays on your device

OWL ROOT has no accounts. To keep up its quality it counts how many use it and what fails, without knowing who (see Usage numbers below). Your settings, favorites, strategies, findings, reports and audit log are stored only on your device, in the Application's data folder and inside your Kali environment. They leave it only through the connections listed below. The news of the team and the usage numbers are part of how the Application works; the others you start yourself or can turn off.

Work journals (off until you open one): while a journal is open, the Application writes down the commands you run in its terminals, when and for how long they ran, what they printed, and your notes. They are stored only in the Application's data folder on your device, and the Application sends none of it. Passwords and keys written in the known ways are hidden before they are saved, unless you turn this off for that journal. The status bar shows when a journal is being written in, and you can stop it, delete an entry, or delete the whole journal at any time.


## 2\. Connections the Application makes

- Updates: the Application contacts GitHub to check for and download its own updates. GitHub receives the usual technical data of a web request, such as your IP address.
- News of the team: when the Application is open, it asks the team's relay on Cloudflare a few times a day for one signed file with news, what the start page shows, a notice when a version should be updated, features that are paused for maintenance, and the computers that were stopped because of abuse. It downloads the pictures and videos of the news from the same relay when they are shown. Nothing about you or your computer is in these requests, and the relay does not record them. When something is meant for a part of the users first, the Application draws a random number on your device to know whether you are among them, and does not send it. The Application compares the list of stopped computers with yours on your own device and sends no result. The file holds no names, and the numbers of a computer cannot be read from it.
- Usage numbers: to keep up the quality and safety of the Application, the team needs to know how many use it, which versions are in use, and what fails. Once a day the Application says whether it is its first time this week and this month, its version and edition, the name of the operating system (for example Windows 11), which of its parts were opened (such as the browser or the files, never which tool), whether an update, the setup or the start succeeded or failed, and whether the interface met an error, without its text. The relay adds the country the request came from. It is added to sums at once: no single message is kept, nor its address, nor any number that would tell you or your computer. The sums are deleted after 400 days. This is part of how the Application works and cannot be turned off separately. You can see in Settings, Terms and privacy, exactly what was sent and what will be.
- Store of packs and extensions: when you open the store or refresh it, the Application downloads the list of reviewed packs and extensions, and those you choose, from GitHub. While an extension with code is installed, it also downloads that list once a day, to learn whether the team stopped one, and, if you turned automatic updates on, new versions. You can turn the daily check off. GitHub receives the same usual technical data. The Application does not send what you have installed: the comparison is made on your device.
- Extensions that name a site: some extensions with code ask a site for something, for example the public CVE list for the description of a vulnerability. The names of the sites are shown before you install the extension and above each of its pages, and the Application contacts them only when you press something there. What you typed on the page may be part of the request. The site receives it together with your IP address and the words "OWL-ROOT-extension", and its own privacy policy applies. Such an extension cannot read your files or the output of your programs. Every request is listed on the extension's page; the list stays on your device and is deleted when the Application closes. The team receives nothing of it.
- Proxy test and VPN: when you test a proxy or use the VPN, the Application asks the service api.ipify.org for the address you appear with.
- Kali and tools (Windows edition): setup downloads Kali Linux and its packages from Microsoft and Kali Linux servers. To use your graphics card with hashcat, it also downloads the maker's libraries: NVIDIA's from the Python Package Index (pypi.org), AMD's from repo.radeon.com and GitHub, and Intel's from Kali Linux servers. The maker's licence applies to them.
- AI assistant (optional, off by default): only when you turn it on and add your own API key, the Application sends the requests you make to the provider you choose (Anthropic, OpenAI, Google, or a server you set). By default addresses and host names are replaced with codes, passwords and hashes are never sent, and you can review each request before it is sent. The provider's own privacy policy applies to that data.
- Kali updates: the Application asks the servers of Kali Linux for available updates every 12 hours, which you can turn off, and downloads them when you ask. It also downloads word lists again when Kali lacks those its tools need.
- AI apps you pair (optional, off by default): an AI program on your computer that you pair with the Application may ask it for what you allow in its settings, such as the text of your terminals, findings and files. What it reads reaches the company that runs that program, whose own privacy policy applies. Unpairing it, or turning the feature off, stops this.
- Built-in browser: what you type in its address bar that is not an address is searched with DuckDuckGo. The sites you open receive what they would from any browser.
- Reports (only when you press Send): what you write in the report window, the pictures or video you attach, the way to reach you if you give one, and the version and edition of the Application, the name of the operating system and the interface language. They go through a relay the team runs on Cloudflare to a private repository on GitHub that only the team can see. The window shows what is sent, except the interface language. While you follow a report, the Application asks the relay for the team's answers when you open the page and every few hours.
- Protection against abuse of reports: with each report or answer the relay checks, and with each report it keeps, the IP address it came from, the network and country of that address, the time, a random number the Application makes for itself, and marks of the computer. A mark is the result of a one-way calculation from a number of the computer: its security chip, its main board, its disk, and the number the operating system gave itself. The numbers themselves are not sent and cannot be read from the marks, and other programs cannot use them to recognise you. Only the owner of the team can see that these are there. They are deleted automatically after 90 days. The team may use them to stop a computer from which harm comes, and then keeps its marks as long as the stop lasts. The decision, without the marks, and your objection to it are kept for two years after it ends. When a report contains a threat or appears to be a crime, the team may also keep this data longer and give it to the competent authorities or as evidence in a legal claim. It is used for nothing else. Reports sent by version 0.1.0-beta.68 did not have them kept.
- Refused requests: to notice attacks, the relay counts the requests it refuses, with the hour, the kind, the country, and a sealed form of the address from which the address cannot be read. This is deleted after 30 days. What members of the team do on their page is recorded for two years.
- Team contact page: when you open it, and once a day at most, the Application asks Instagram for the public pictures of the team's accounts. Instagram receives the usual technical data of a web request. If you choose an account, it opens in the built-in browser, where Instagram's own privacy policy applies.
- The tools you run contact the targets you configure, and some ask public services about them: subdomain discovery, which is on by default, gives the name of your target to such services. That traffic is under your control and responsibility.
- Out-of-band detection (optional, off by default): when you turn it on in a nuclei step of a strategy, the scan uses public servers run by ProjectDiscovery, the makers of nuclei. The target may send requests to them, so they can see its address, what it sends, and the address of your computer. ProjectDiscovery's own terms apply to that data.

## 3\. Secrets

Your Kali password is passed directly to Kali and is not stored by the Application. AI provider keys and the passwords of proxies you add are kept in the Windows Credential Manager, or on Kali in a file readable only by your user account. A key for a server you set yourself is kept only until the Application closes. A VPN configuration and its account are kept inside Kali, readable only by its administrator (root).


## 4\. Your control

You can delete your data at any time by removing the Application's data folder, the Kali environment, or individual items inside the Application. To have a report and what was kept with it deleted, contact the team with its number. Turning the AI assistant off stops all of its requests to AI providers; AI apps you paired are turned off in their own section.


## 5\. Changes

If this policy changes, the Application will show the new version and ask you to accept it.


## This website

This part is about the site you are reading, not about the application.

- The site has no cookies, no analytics, and no fonts or scripts from other companies.
- Your choice of a light or dark page, and whether the menu is folded, stay in your browser.
- Search runs in your browser. What you type in it is not sent anywhere.
- GitHub hosts the site and records the IP addresses of visitors for security ([About GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)).
