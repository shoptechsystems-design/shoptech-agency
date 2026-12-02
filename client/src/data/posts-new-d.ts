import type { Post } from "./posts";

export const NEW_POSTS_D: Post[] = [
  {
    slug: "non-human-identities-service-accounts-and-ai-agents",
    title: "Securing Service Accounts and AI Agent Credentials",
    description: "Service accounts, API keys, bots and AI agents are identities too. Learn how to inventory, limit and rotate their credentials before they leak.",
    date: "2026-11-28",
    category: "Security",
    readMins: 9,
    sections: [
      { p: [
        "When people talk about account security they usually mean employees: strong passwords, multi-factor authentication, a lockout after too many failed attempts. Yet most of the logins inside a modern business are not people at all. Your website talks to a payment provider with an API key. Your accounting tool syncs with your store through a token. A backup script, a deployment pipeline, a reporting bot and, increasingly, an AI agent all sign in to something every day, and none of them can answer an MFA prompt.",
        "These machine logins are called non-human identities, and in most organizations they far outnumber the human ones. They are also where many real breaches begin, because their credentials are long-lived, widely shared and rarely reviewed. This guide explains what non-human identities are, why attackers like them, and a practical routine for a small team to bring them under control without buying a new platform."
      ] },
      { h: "What counts as a non-human identity", p: [
        "A non-human identity is any credential that lets software, rather than a person, access a system. If a program can sign in with it, it belongs on the list. The common types look like this:"
      ], list: [
        "Service accounts: accounts created for an application, scheduled job or server to access a database, file store or cloud platform.",
        "API keys and tokens: strings your code sends to a third-party service such as payments, email, maps or analytics.",
        "Cloud roles and access keys: permissions attached to a virtual machine, container or function so it can reach other cloud resources.",
        "Bots and automations: integration tools, chat bots, scripts and no-code workflows that act on your behalf.",
        "CI/CD credentials: the secrets your build and deployment pipeline uses to publish software and change infrastructure.",
        "AI agents: programs that call a language model and then use tools, such as reading email, querying a database or sending messages, with credentials you gave them."
      ] },
      { h: "Why attackers go after them", p: [
        "Machine credentials are attractive for the same reasons they are convenient. They are usually created once and never changed. They often have broad permissions because nobody wanted to debug a permission error at midnight. They are copied into code repositories, configuration files, chat messages and tickets, where they spread far beyond their intended home. And because no human is attached to them, nobody notices when they behave strangely.",
        "Attackers know this. Leaked keys are routinely harvested from public code repositories, build logs and misconfigured storage, and an over-privileged service account gives an intruder a quiet, trusted way to move through your systems. There is no phishing email to spot and no unusual login screen, just a valid credential doing exactly what valid credentials do."
      ] },
      { h: "Why AI agents raise the stakes", p: [
        "An AI agent is a non-human identity that makes decisions. A traditional integration does the same narrow thing every time; an agent chooses what to do next based on instructions and on whatever content it reads. That means the damage it can cause is bounded only by the permissions its credentials carry. If an agent can read every customer record and send email as the company, then anything that manipulates the agent, such as a malicious message in an inbox it processes, inherits that reach.",
        "This is why identity design matters more for agents than for ordinary scripts. Our guide to prompt injection covers how agents get tricked; here the focus is the other half of the defense, which is making sure that even a tricked agent holds only a small, short-lived key to a small part of your systems."
      ] },
      { h: "Step 1: Inventory every machine credential and give it an owner", p: [
        "You cannot protect what you cannot list. Start a simple register, a spreadsheet is fine, with one row per non-human identity. Record what it is, which system it accesses, what permissions it has, where the secret is stored, when it was created, and which named person is responsible for it.",
        "To find the entries, check your cloud console and database users, the API settings page of each third-party service you use, your deployment pipeline's secret store, your password manager's shared vaults, and the environment files on servers. Search your code repositories for strings that look like keys. Expect to find credentials nobody remembers creating. For each one, either assign an owner or schedule it for deletion. A credential without an owner is the one most likely to be abused, because nobody will notice."
      ] },
      { h: "Step 2: One identity per workload or agent", p: [
        "Sharing a single key across several jobs is the most common shortcut and the most expensive one. If the backup script, the reporting tool and the website all use the same database login, you cannot tell them apart in the logs, you cannot remove one without breaking the others, and a leak from the weakest of them exposes all three.",
        "Give every application, job and agent its own identity. Name it clearly, for example orders-sync-prod or support-agent-staging, so a log entry tells you what acted. Keep production and test credentials separate, so a mistake or a leak in testing cannot touch live data. The same rule applies to AI agents: each agent should have its own account rather than borrowing a person's login, so its actions can be traced, limited and switched off on their own."
      ] },
      { h: "Step 3: Grant the least privilege that works", p: [
        "Least privilege means each identity can do only what its job requires and nothing more. A reporting tool needs read access to a few tables, not the ability to delete them. A support agent that drafts replies needs to read the relevant tickets and orders, not export the entire customer list or change prices.",
        "Work from the bottom up. Start with no access, add the specific permissions the task needs, and test. Prefer narrow scopes on third-party keys, many providers let you restrict a key to certain actions or to your server addresses. Split read and write into separate identities where practical. For agents, separate the ability to look something up from the ability to change something, and require human approval for the changes that are hard to undo, such as refunds, deletions and outbound messages."
      ] },
      { h: "Step 4: Prefer short-lived credentials and rotate the rest", p: [
        "A key that never expires is a permanent liability. If it leaks today, it still works next year. Wherever your platform supports it, use credentials that expire on their own: temporary tokens issued to a workload for minutes or hours, cloud roles that hand out rotating keys automatically, or tokens your pipeline requests for each run instead of storing a permanent secret.",
        "Where a long-lived secret is unavoidable, rotate it on a schedule and make rotation easy enough that you will actually do it. That means the secret lives in one place, applications read it from there, and changing it does not require editing code. Also rotate immediately when someone with access leaves the team, when a laptop is lost, or when a key may have appeared somewhere it should not. If rotating a key would break production in a way nobody can predict, that is itself a finding: it tells you the dependency is not understood."
      ] },
      { h: "Step 5: Keep secrets out of code, repos and chat", p: [
        "Secrets belong in a secrets manager or the secure variable store of your hosting or pipeline platform, not in source code, not in a committed configuration file, and not pasted into chat or tickets. A key committed to a repository stays in its history even after the file is changed, so treat any committed secret as exposed and replace it.",
        "Add automated protection. Secret-scanning tools can check commits before they are pushed and scan existing history, and many code hosting platforms offer this built in. Keep environment files out of version control with an ignore rule. Limit who can read production secrets to the few people and systems that need them, and make sure the secrets manager records who accessed what."
      ] },
      { h: "Step 6: Log, alert and keep a kill switch", p: [
        "Logging turns a silent credential into an accountable one. Record each identity's sign-ins and the sensitive actions it performs, and keep those logs somewhere an intruder using the same credential cannot edit. Then decide what unusual looks like for each one: a billing integration that suddenly reads thousands of customer records, a key used from a country you have never operated in, an agent that starts sending messages at three in the morning.",
        "Finally, rehearse revocation. For every identity you should know how to disable it in minutes and what will break when you do. A kill switch you have never tested is a hope, not a control. For AI agents in particular, make it possible to pause an agent or cut its credentials without a code deployment."
      ] },
      { h: "A worked example: a small online retailer", p: [
        "Imagine a small online store with four machine identities: the website, which uses a payment provider key; an inventory sync job that updates stock between the warehouse tool and the shop; a nightly backup script; and a new AI support agent that drafts replies to customer emails. Today they all share one cloud access key that a former contractor created and that sits in a configuration file in the code repository.",
        "The owner applies the routine above. She lists the four identities and names an owner for each. She creates separate keys for the website, the sync job and the backup script, each limited to the specific storage and services it uses, and deletes the shared key after confirming nothing else depends on it. The payment key is restricted to the actions the website needs and stored in the hosting platform's secure variables instead of the repository, and the leaked history is treated as exposed so the old key is replaced. The support agent gets its own account that can read orders and tickets and write drafts, but cannot issue refunds or send mail without a person approving. Logging alerts her if any identity behaves unusually. None of this required new software, only a few hours and a spreadsheet, and the next leak would now expose one narrow key rather than the whole business."
      ] },
      { h: "Common mistakes", list: [
        "Treating a shared team key as convenient rather than as a single point of failure.",
        "Giving broad administrator rights to make an error message go away, and never narrowing them afterward.",
        "Storing secrets in code, wikis, chat threads or screenshots.",
        "Letting an AI agent sign in as a real employee, so its actions are indistinguishable from theirs.",
        "Rotating a key without updating every system that uses it, causing an outage that discourages future rotation.",
        "Forgetting to revoke credentials when a contractor, tool or integration is retired.",
        "Having logs but nobody who looks at them."
      ] },
      { h: "A step-by-step checklist", list: [
        "List every API key, service account, cloud role, bot and agent, with an owner for each.",
        "Delete credentials nobody can explain.",
        "Give each workload and each agent its own identity, separate for production and testing.",
        "Cut permissions to the minimum and require human approval for irreversible agent actions.",
        "Move secrets into a secrets manager or secure variable store and out of code.",
        "Turn on secret scanning for your repositories and pipelines.",
        "Switch to short-lived credentials where possible and set a rotation schedule for the rest.",
        "Log activity per identity, set alerts for unusual behavior, and test your kill switch."
      ] },
      { h: "Frequently asked questions", p: [
        "What is the difference between a service account and an API key? A service account is an identity inside a system that software uses to sign in, while an API key is a secret string that proves a caller is allowed to use a service. In practice they serve the same purpose for machines and need the same care: limited permissions, an owner, storage outside your code and regular rotation.",
        "Do small businesses really need to worry about this? Yes, because the exposure scales with how many tools you connect, not with how large your company is. A handful of integrations with broad, long-lived keys is enough to create a serious weakness, and the fixes at small scale are cheap and quick.",
        "Is a password manager enough to store machine secrets? It is better than code or chat, but a dedicated secrets manager or your platform's secure variable store is a better fit because applications can read from it automatically and it can log access and support rotation. A password manager is still a reasonable interim step for small setups.",
        "How often should we rotate API keys? There is no single correct interval. Rotate whenever a key may have been exposed or someone with access leaves, and otherwise on a regular schedule that your team can realistically follow. Short-lived credentials remove most of the need to decide.",
        "Should AI agents use the same login as the person who set them up? No. Give each agent its own identity with only the access its job needs. That way its actions are traceable, its permissions can be limited, and you can switch it off without locking out a human."
      ] },
      { h: "Key takeaways", list: [
        "Machine credentials, from API keys to AI agents, are identities and usually far outnumber human users.",
        "Attackers prefer leaked keys and over-privileged service accounts because they are valid, quiet and rarely monitored.",
        "Give every workload and agent its own identity, with an owner, minimal permissions and short-lived credentials where possible.",
        "Keep secrets in a secrets manager, scan for leaks, and treat any committed secret as exposed.",
        "Log activity and practice revoking access, so a leak costs you one narrow key rather than the whole business."
      ] },
    ],
  },
  {
    slug: "software-supply-chain-security-and-sboms-for-small-teams",
    title: "Software Supply Chain Security and SBOMs for Small Teams",
    description: "Your app is mostly other people's code. Learn how to track dependencies, scan for risks and use an SBOM without a dedicated security team.",
    date: "2026-11-27",
    category: "Security",
    readMins: 9,
    sections: [
      { p: [
        "Modern software is assembled more than it is written. A typical web application pulls in hundreds of open-source packages, and each of those pulls in more. Your own code may be a small fraction of what actually runs on your server or in your customer's browser. That is a huge productivity gain, and it also means your security depends on the care taken by thousands of strangers you have never met.",
        "Attacks on this chain, often called software supply chain attacks, target the packages, build tools and publishing accounts that sit between a developer and a running product. This article explains how they work, what a software bill of materials (SBOM) is and why it helps, and a set of habits a small team can adopt without hiring a security specialist."
      ] },
      { h: "What supply chain attacks look like", p: [
        "You do not need to know the history of specific incidents to understand the patterns, because they are few and recurring. In each one, the attacker gets their code to run inside your project without ever attacking you directly."
      ], list: [
        "Typosquatting: a malicious package with a name one character away from a popular one, installed when someone mistypes a command.",
        "Compromised maintainer accounts: an attacker takes over a legitimate maintainer's registry account and publishes a poisoned update of a trusted package.",
        "Malicious install scripts: packages that run code automatically when installed, before anyone has reviewed it.",
        "Abandoned packages: libraries nobody maintains anymore, which keep working but never receive security fixes, and can be taken over by someone new.",
        "Poisoned build tools: tampering with the pipeline or the tools that turn source code into the released product, so the shipped result differs from what was reviewed.",
        "Known vulnerabilities in old versions: not an attack by itself, but the most common way a dependency hurts a project, simply by being out of date."
      ] },
      { h: "Your real dependency footprint", p: [
        "Developers usually think about direct dependencies, the handful of packages they chose on purpose. Those packages depend on others, which depend on others again, and these indirect ones are called transitive dependencies. They usually make up the great majority of what is installed, and nobody on your team picked them.",
        "You can see this for yourself. Run the dependency listing command for your language, such as npm ls or the equivalent in your package manager, and look at the length of the output. The point is not to alarm you. It is to make clear why you need tooling rather than hope: you cannot review that much code by hand, but you can keep a precise list of it, watch that list for problems and limit how much you take on in the first place."
      ] },
      { h: "What an SBOM is and why it helps", p: [
        "A software bill of materials is a structured inventory of the components inside a piece of software: each package, its version, where it came from, and often its license. It is the software equivalent of an ingredients list. Two formats are widely used, SPDX and CycloneDX, and most tooling can produce either.",
        "The practical value shows up on the day a new vulnerability is announced. Instead of asking developers to search through projects, you search your SBOMs and answer a simple question: are we using the affected component, and in which products? Without an inventory that question can take days. With one it takes minutes. SBOMs are also increasingly requested by larger customers and in procurement, so being able to generate one is becoming a business advantage, not only a security habit.",
        "For a small team, the right goal is modest: generate an SBOM automatically as part of each build, store it with the release, and make sure someone knows how to search it. Many build tools and scanners can output one with a single command."
      ] },
      { h: "Lockfiles and pinning: make installs repeatable", p: [
        "A lockfile records the exact version of every direct and transitive dependency that was installed. Committing it to your repository and installing from it in your build means you get the same code every time, rather than whatever the newest version happens to be today. Without a lockfile, a poisoned release published an hour ago can silently flow into your next deployment.",
        "Use the strict install command that respects the lockfile in your pipeline, for example npm ci instead of npm install, and treat unexpected changes to the lockfile in a pull request as something to read, not skip. Pin versions of important build tools and container base images as well, so upgrades are decisions you make rather than events that happen to you."
      ] },
      { h: "Scan continuously, not once a year", p: [
        "Vulnerability scanning compares your list of dependencies against databases of known problems and tells you which of yours are affected. Free and built-in options cover most small teams. Package managers include audit commands such as npm audit. Services such as Dependabot and Renovate open pull requests automatically when a dependency has a fix. Tools such as OSV-Scanner check your lockfiles against a large open vulnerability database and work across many languages.",
        "Run a scan in your pipeline on every change and on a schedule, because new vulnerabilities are published against old code every week. The aim is not zero findings, which is unrealistic, but a short feedback loop: new findings are triaged quickly, serious ones are fixed, and the rest are recorded with a reason. Decide in advance who looks at the alerts, otherwise they become background noise."
      ] },
      { h: "Review new dependencies before adding them", p: [
        "The cheapest security decision is the one made before a package enters your project. Adding a dependency should take a minute of thought, not zero. Look at a few things before you install something new:"
      ], list: [
        "Do you need it at all? A small helper you can write in ten lines is safer than a package with its own tree of dependencies.",
        "Is it maintained? Check recent releases, open issues and whether more than one person can publish it.",
        "Is it widely used and well established, or brand new with a name suspiciously close to a popular package?",
        "Does it run install scripts, and does it need that?",
        "Is the license compatible with how you use it?",
        "How many dependencies does it bring with it?"
      ] },
      { h: "Protect the accounts and pipeline that publish your code", p: [
        "If your team publishes packages, container images or releases, the accounts that do it are high-value targets. Turn on two-factor authentication for your registry and code hosting accounts and use hardware keys or authenticator apps rather than text messages where you can. Where your registry supports trusted publishing, which lets your build pipeline publish without a long-lived token stored anywhere, use it.",
        "Also think about the build itself. Build provenance is a signed record of what source code and process produced a given artifact, and frameworks such as SLSA describe levels of assurance for it. A small team does not need the highest level. Starting by building releases in a controlled pipeline instead of from a developer laptop, and keeping that pipeline's access tight, delivers most of the benefit and links back to managing machine credentials carefully."
      ] },
      { h: "Keep dependencies small and current", p: [
        "Two habits reduce risk more than any tool. First, keep the number of dependencies low: every package you remove is one less thing to monitor. Periodically list what you have and delete what is unused. Second, update on a steady rhythm, such as a short review every week or two, rather than in a panic once a year. Small, frequent updates are easier to test and roll back than a huge jump across several major versions.",
        "Be especially cautious with the one-off package that has not been updated in years and does something important. Either find a maintained alternative, take a copy of the code you really need and own it, or accept the risk consciously and record that you did."
      ] },
      { h: "A worked example: a small agency web app", p: [
        "Picture a five-person agency that maintains a customer portal built with a popular JavaScript framework. The project has a few dozen direct dependencies and, once you count indirect ones, many hundreds. There is no lockfile discipline, builds run from whoever's laptop is nearest, and nobody has looked at dependency alerts in months.",
        "They make four changes over a week. They commit the lockfile and switch the build to the strict install command. They move builds to a hosted pipeline that also runs an audit and a lockfile scan and generates an SBOM stored with each release. They turn on automated update pull requests with a rule that one named person reviews them each Monday. And they add a short checklist to code review for any new package. A month later a vulnerability is announced in a widely used library. Instead of guessing, the lead searches the stored SBOMs, finds that two of their projects include it, and ships patched releases the same day."
      ] },
      { h: "Common mistakes", list: [
        "Running npm install in production builds instead of installing exactly from the lockfile.",
        "Ignoring dependency alerts because there are too many, instead of triaging them.",
        "Adding a package for a trivial task without checking who maintains it.",
        "Building and publishing releases from personal laptops with long-lived tokens.",
        "Treating an SBOM as a compliance document that is generated once and filed away.",
        "Updating everything at once after a year of neglect, then abandoning the update when something breaks."
      ] },
      { h: "A step-by-step checklist", list: [
        "Commit your lockfiles and install from them in the pipeline.",
        "Generate an SBOM (SPDX or CycloneDX) for every release and store it with the release.",
        "Run a dependency scan on every change and on a weekly schedule.",
        "Enable automated update pull requests and name the person who reviews them.",
        "Add a quick review step for any new dependency: need, maintenance, install scripts, size, license.",
        "Turn on two-factor authentication for registry and code hosting accounts and use trusted publishing where available.",
        "Build releases in a controlled pipeline with tightly limited credentials.",
        "Remove unused dependencies a few times a year."
      ] },
      { h: "Frequently asked questions", p: [
        "Do we really need an SBOM if we are a small team? You do not need it for compliance in most cases, but it is cheap to generate and invaluable the day a serious vulnerability is announced. It also helps if a larger customer asks what is inside your product.",
        "What is the difference between SPDX and CycloneDX? Both are standard ways to describe the components in software. SPDX grew out of license compliance and CycloneDX out of security use, and most modern tools can export either, so choose the one your tooling and customers prefer.",
        "Is npm audit enough? It is a good start for JavaScript projects, but it only covers known issues in that ecosystem and says nothing about whether a package is trustworthy. Combine it with a broader scanner, automated update pull requests and a review step for new packages.",
        "Should we pin every version exactly? Pin through a committed lockfile so builds are repeatable, but do not freeze forever. The aim is controlled change: you decide when to update, and you update often enough to receive security fixes.",
        "How do we know if a package is trustworthy? You can never be certain, but you can improve the odds. Prefer widely used, actively maintained packages, check who can publish them, avoid unnecessary install scripts, and keep your dependency count low."
      ] },
      { h: "Key takeaways", list: [
        "Most of your application is other people's code, so your security depends on how you choose, track and update it.",
        "Lockfiles, strict installs and continuous scanning prevent the most common supply chain problems.",
        "An SBOM turns the question are we affected into a quick search instead of a scramble.",
        "Protect the accounts and pipeline that publish your software with two-factor authentication and trusted publishing.",
        "Fewer dependencies, reviewed before adding and updated regularly, are the cheapest defense of all."
      ] },
    ],
  },
  {
    slug: "post-quantum-cryptography-what-small-businesses-should-do",
    title: "Post-Quantum Cryptography: What Small Businesses Should Do",
    description: "Quantum computers may one day break today's public-key encryption. Learn what is changing, what is already happening and what to do now.",
    date: "2026-11-26",
    category: "Security",
    readMins: 9,
    sections: [
      { p: [
        "Every time someone visits your website over HTTPS, signs a document digitally or connects to your office over a VPN, mathematics quietly protects the connection. Much of that protection relies on public-key cryptography, the family of algorithms behind RSA and elliptic curve systems. Researchers have long warned that a sufficiently powerful quantum computer could break these algorithms, and the security community is now replacing them with new ones designed to resist quantum attacks. That effort is called post-quantum cryptography.",
        "For a small business this can sound like a problem for governments and banks. In reality, the transition is already starting inside the browsers, operating systems and services you use, and a few inexpensive decisions now will make it painless. This guide explains the threat in plain language, what standards exist, what is uncertain, and a realistic to-do list for a business without a security department."
      ] },
      { h: "What the quantum threat actually is", p: [
        "Today's secure connections use two kinds of cryptography together. Symmetric encryption, such as AES, protects the bulk of the data once two parties share a secret key. Public-key cryptography is what lets two strangers agree on that secret key in the first place, and what lets you verify a digital signature or a website certificate. Public-key algorithms such as RSA and elliptic curve cryptography rely on mathematical problems that are hard for ordinary computers but could be solved efficiently by a large, well-built quantum computer.",
        "Symmetric encryption and hashing are affected much less and are generally considered manageable with longer keys. So the weak point is the public-key layer: key exchange, digital signatures and certificates. That is why the migration focuses on replacing those parts, not on rebuilding everything."
      ] },
      { h: "Harvest now, decrypt later", p: [
        "The reason this matters before such a computer exists is a tactic called harvest now, decrypt later. An attacker who can record encrypted traffic today can store it and wait. If quantum computers capable of breaking current public-key encryption arrive years from now, the recording could be decrypted then. Data that is only sensitive for a few days is not much of a target. Data that must stay confidential for many years, such as medical or legal records, long-term contracts, trade secrets and personal identity information, is.",
        "This is the single most useful idea for deciding how urgent the topic is for you. Ask not whether a quantum computer exists today, but how long the information you protect needs to stay secret, and whether anyone could be recording it on the way."
      ] },
      { h: "The new standards: FIPS 203, 204 and 205", p: [
        "After years of public competition among cryptographers, the US standards agency NIST published its first post-quantum cryptography standards in August 2024. There are three:"
      ], list: [
        "FIPS 203 (ML-KEM): a key-establishment mechanism, used to agree on shared secret keys. This is the one most relevant to protecting connections.",
        "FIPS 204 (ML-DSA): a digital signature scheme, used for verifying identity and integrity.",
        "FIPS 205 (SLH-DSA): a second, hash-based signature scheme intended as a conservative alternative."
      ] },
      { h: "What is certain and what is not", p: [
        "Two things are well established. First, the standards exist and are being built into mainstream software. Second, NIST's transition guidance, published as NIST IR 8547, lays out a plan to deprecate quantum-vulnerable public-key algorithms after 2030 and to disallow them after 2035. Those dates mostly bind US federal systems directly, but they influence vendors, products and customer requirements everywhere, so they act as a de facto timeline for the industry.",
        "One thing is not known: when, or whether on any particular schedule, a cryptographically relevant quantum computer will be built. Estimates vary widely and nobody can give an honest exact date. Be skeptical of anyone who claims certainty in either direction, whether predicting imminent catastrophe or promising it will never happen. The sensible position is preparation that costs little, because the migration takes years and cannot be done overnight when the risk becomes obvious."
      ] },
      { h: "What is already happening without you", p: [
        "Much of the early work is being done by the companies that build the infrastructure. Major web browsers and large content delivery networks already deploy hybrid post-quantum key exchange in TLS, the protocol behind HTTPS. Hybrid means a connection combines a traditional algorithm with a post-quantum one, so it stays protected even if one of them turns out to be weak. If you keep your browsers, operating systems and hosting up to date, a growing share of your traffic gets this protection automatically.",
        "That is the good news. The caution is that your own software, internal systems, older devices and third-party services will move at the pace of their vendors, and some will lag. Your job is not to implement the mathematics. It is to know what you use and to make sure it keeps being updated."
      ] },
      { h: "Where a small business uses public-key cryptography", p: [
        "Before you can plan, you need to know where the exposure is. Public-key cryptography is more widespread than most people realize. Look for it in these places:"
      ], list: [
        "TLS and HTTPS: your website, web applications, APIs and any customer portals.",
        "Certificates: the certificates on your servers, email systems and internal tools, and the certificate authority that issues them.",
        "VPNs and remote access: staff connecting to the office or to cloud systems.",
        "SSH keys: administrators and automated jobs logging in to servers.",
        "Code signing and document signing: signed software, update packages and digitally signed contracts.",
        "Email and messaging encryption: S/MIME, PGP and similar tools if you use them.",
        "Embedded and IoT devices: equipment with long lifespans that cannot easily be updated."
      ] },
      { h: "Practical steps for a small business", p: [
        "You do not need a large project. A short, sensible plan covers nearly all of the benefit.",
        "First, make an inventory of the places above and note which systems you control and which a vendor manages. Second, keep everything updated, including operating systems, browsers, libraries, VPN software and your hosting or CDN configuration, because post-quantum support arrives through ordinary updates. Third, ask your key vendors a simple question: what is your post-quantum roadmap? Reasonable providers will have an answer, and the response is itself useful information about how seriously they take security. Fourth, favor crypto-agility, meaning the ability to change algorithms without redesigning a system. Avoid hard-coding a particular algorithm or key size into your own software, and prefer products that let you update cryptographic settings centrally.",
        "Fifth, prioritize long-lived confidential data. If you hold records that must remain private for a decade or more, treat the protection of those, and of the channels that carry them, as the first priority. Finally, never invent or modify cryptography yourself. Use well-reviewed libraries and the standard algorithms they offer. Custom cryptography is the most reliable way to create a weakness."
      ] },
      { h: "A worked example: a small accounting practice", p: [
        "Imagine a small accounting practice that stores client tax records for many years and exchanges documents with clients through a web portal, a VPN for staff working remotely and a cloud storage service. Nothing about their business is unusual, yet client financial records are exactly the kind of data that stays sensitive for a long time.",
        "The practice owner spends an afternoon on an inventory and discovers the portal is hosted by a vendor behind a major CDN, the VPN appliance runs old firmware, and signed engagement letters use a signing service she has never reviewed. She schedules a firmware update for the VPN and turns on automatic updates elsewhere, emails the portal vendor and the signing service asking for their post-quantum plans, and checks that her staff's browsers update automatically. She also notes that archived records stored in cloud storage are the long-lived data of most concern, so she asks the storage provider about their encryption approach and her options for protecting the archive. Total cost: a few hours and some emails, with a clear record of what to revisit next year."
      ] },
      { h: "Common mistakes", list: [
        "Assuming the topic is irrelevant because you are small, or panicking because it is in the news.",
        "Believing quantum computers already break everything today, or that nothing will ever change.",
        "Trying to implement or customize cryptography instead of using updated standard products.",
        "Forgetting devices and systems that are hard to update, such as old appliances and embedded equipment.",
        "Hard-coding algorithms and key sizes into your own software so they are difficult to change later.",
        "Ignoring vendors' answers, or never asking the question in the first place."
      ] },
      { h: "A step-by-step checklist", list: [
        "List where you use TLS, certificates, VPNs, SSH, signing and encrypted email.",
        "Note which of these your vendors manage and which you manage.",
        "Turn on automatic updates for operating systems, browsers, VPN software and libraries.",
        "Ask each key vendor for their post-quantum roadmap and record the answers.",
        "Identify data that must stay confidential for many years and prioritize its protection.",
        "Design new software so cryptographic algorithms can be changed through configuration or updates.",
        "Replace or plan to replace unsupported devices that can never be updated.",
        "Review the list once a year and check for new vendor announcements."
      ] },
      { h: "Frequently asked questions", p: [
        "Can quantum computers break encryption today? No practical quantum computer is known to break the public-key encryption used on the internet today. The concern is about the future, and about data that might be recorded now and decrypted later, which is why the migration is starting early.",
        "Do I need to buy anything? Usually not. For most small businesses the work is keeping software up to date, asking vendors about their plans and choosing products that support the new standards as they appear, not purchasing special equipment.",
        "What does hybrid mean? Hybrid key exchange combines a traditional algorithm with a post-quantum one, so the connection is protected if either one holds. It is a cautious way to adopt new algorithms while confidence in them grows.",
        "Does this affect symmetric encryption like AES and password hashing? Much less. Those are considered manageable with sufficiently long keys and strong parameters, and the main migration effort concerns key exchange, signatures and certificates.",
        "When should we finish migrating? Follow your vendors and keep an eye on guidance such as NIST IR 8547, which points to deprecating current public-key algorithms after 2030 and disallowing them after 2035. Treat those as the planning horizon, and start the low-cost steps now."
      ] },
      { h: "Key takeaways", list: [
        "The quantum threat concerns public-key cryptography: key exchange, signatures and certificates.",
        "Harvest now, decrypt later makes long-lived confidential data the main reason to prepare early.",
        "NIST published FIPS 203, 204 and 205 in August 2024, and browsers and CDNs already use hybrid post-quantum key exchange.",
        "When a quantum computer capable of breaking current encryption will exist is uncertain, so cheap preparation beats both panic and complacency.",
        "Inventory, update, ask vendors, favor crypto-agility and never roll your own cryptography."
      ] },
    ],
  },
  {
    slug: "eu-ai-act-guide-for-small-businesses-using-ai",
    title: "EU AI Act: A Practical Guide for Small Businesses",
    description: "What the EU AI Act means if you build or use AI tools: risk levels, transparency duties, shifting deadlines and a simple compliance checklist.",
    date: "2026-11-25",
    category: "Business Strategy",
    readMins: 9,
    sections: [
      { p: [
        "Many small businesses now use AI without thinking of themselves as AI companies. A chatbot answers customer questions, a tool drafts product descriptions, software ranks job applications or flags suspicious payments. If any of that touches people in the European Union, the EU AI Act may apply to you, even if your business is based somewhere else. The law is long and the timeline has been moving, which has left a lot of owners unsure what they actually have to do.",
        "This guide gives the practical picture: how the Act sorts AI into risk levels, whether it applies to you, what is already in force, which dates have shifted, and a short plan a small team can follow. It is general information, not legal advice. Because deadlines and guidance are still being updated, confirm the current position on the European Commission's official pages or with a qualified adviser before relying on any date here."
      ] },
      { h: "How the Act is built: risk levels", p: [
        "The EU AI Act is a risk-based law. Instead of one set of rules for all AI, it treats different uses differently depending on how much harm they could cause. Think of four broad levels:"
      ], list: [
        "Prohibited practices: a small set of uses considered unacceptable, such as certain manipulative techniques and social scoring. These are banned outright.",
        "High-risk uses: AI used in sensitive areas such as hiring and employment, credit scoring, education and access to essential services. These face strict requirements around risk management, data quality, documentation, human oversight and accuracy.",
        "Transparency-risk uses: systems that interact directly with people or generate content, such as chatbots and AI-generated images, audio and text. These mainly carry duties to be open that AI is involved.",
        "Minimal-risk uses: most everyday AI, such as spam filters or a recommendation feature, which face no new obligations beyond existing law."
      ] },
      { h: "Does it apply to you?", p: [
        "The Act is not limited to companies in the EU. It can apply to businesses outside the EU when the output of their AI system is used within the EU. If you sell to European customers, serve European users or process applications from people in Europe, assume you should check.",
        "It also matters what role you play. A provider develops an AI system or model, or has one developed, and places it on the market under its own name. A deployer is an organization that uses an AI system in its own operations. Many small businesses are deployers of tools built by others, such as a hosted chatbot or screening software. Some are providers, for example a company that builds an AI feature into its own product. The obligations differ by role, and a business can be both. Identify which you are for each AI system, because that determines your list of duties."
      ] },
      { h: "What already applies", p: [
        "Parts of the Act have been in force for some time. Since February 2025, the prohibited practices and the AI literacy duties have applied. AI literacy means that organizations using AI should take steps to make sure the people operating it have a sufficient understanding of how it works, what its limits are and how to use it responsibly. This is not about certificates. It is about proportionate training and clear guidance for staff who use AI at work.",
        "Since August 2025, obligations for providers of general-purpose AI models have applied. If you only use a major vendor's model through an app or API, those duties mostly rest with the vendor, though you should still check what your vendor says about compliance. If you train or substantially modify such models yourself, you need specialist advice."
      ] },
      { h: "Transparency duties from August 2026", p: [
        "For most small businesses the part that matters most in practice is transparency. Obligations began applying in August 2026 for certain systems, and they include telling people when they are interacting with an AI system, for example a customer service chatbot, unless it is obvious from the context. They also include labeling content that is AI-generated or manipulated in specified situations, such as synthetic images, audio or video that could be mistaken for real.",
        "Transitional arrangements may apply to systems already on the market, so check the current details and the exact wording for your use case. A sensible, low-cost approach is not to wait for the last day. Add a short, plain notice to your chatbot, decide a consistent way to mark AI-generated media, and keep a record of where you use these features."
      ] },
      { h: "High-risk uses and the shifting dates", p: [
        "Obligations for many high-risk uses, including AI used in hiring, credit scoring and education, were originally scheduled to apply from August 2026. Changes proposed and adopted through the EU's Digital Omnibus package have pushed many of them back, with the date for numerous high-risk systems now December 2027, and later still for AI built into products already covered by other regulation. Because this has changed and may change again, do not treat any single date, including these, as final.",
        "The practical advice is the same whatever the dates turn out to be. If you use AI for decisions about people, such as screening applicants, scoring customers or assessing students, treat that as your highest-risk category, avoid fully automated decisions, keep a human involved who can genuinely override the tool, and ask your vendor for documentation. Delay in the deadline is a reason to prepare calmly, not to ignore it."
      ] },
      { h: "A practical plan for a small business", p: [
        "You can cover most of what a small business needs in six steps, and none requires a legal department.",
        "Inventory your AI. List every AI tool or feature you use or build, who uses it and what it is used for. Include the quiet ones inside other software. Classify the risk. For each item, decide whether it is prohibited, high-risk, transparency-relevant or minimal, and note your role as provider or deployer. Train your people. Give staff who use AI simple guidance on what it can and cannot do, which data they must not paste into it, and when a human must check the output, which satisfies the AI literacy expectation in a proportionate way.",
        "Add transparency. Tell people when they are talking to an AI and mark AI-generated content where required. Keep records. Document what each system is for, which vendor supplies it, how it was configured and what human oversight exists. Check your vendors. Ask the suppliers of your AI tools how they approach the Act, what documentation they can provide and whether they offer contract terms covering compliance. If you build AI features for clients, a development partner experienced in AI compliance can help you design them with documentation and human oversight from the start."
      ] },
      { h: "A worked example: a small e-commerce company", p: [
        "Consider a small online store that sells to customers across Europe. It uses an AI chatbot on its website to answer shipping questions, an AI writing tool to draft product descriptions, and a screening tool that ranks applications when it hires seasonal warehouse staff.",
        "Using the plan, the owner finds three AI uses. The chatbot is a transparency case, so she adds a visible line saying customers are talking to an automated assistant and offers a way to reach a person. The writing tool is low risk, but she decides that any AI-generated product images used as realistic photos will carry a clear label and that text is reviewed by a person before publishing. The applicant screening tool is the one that worries her, because hiring is a sensitive area. She stops using its ranking as an automatic filter, makes sure a person reads every application, asks the vendor for documentation on how it works, and notes that this is the use most likely to face stricter rules. She records all three in a one-page register and schedules a review every six months."
      ] },
      { h: "Common mistakes", list: [
        "Assuming the Act does not apply because your company is outside the EU.",
        "Treating every AI tool as high-risk and freezing all use, or treating none as relevant and ignoring the rules.",
        "Using AI to rank, filter or reject people with no human genuinely reviewing the result.",
        "Forgetting to tell customers they are talking to an AI.",
        "Relying on a single deadline date that has since moved.",
        "Assuming the vendor handles everything, without checking contracts and documentation."
      ] },
      { h: "A step-by-step checklist", list: [
        "List every AI system you use or build, and who is responsible for each.",
        "Decide whether you are provider, deployer or both for each one.",
        "Check that no use falls into a prohibited practice.",
        "Mark the sensitive uses, especially anything affecting hiring, credit, education or access to services.",
        "Brief staff on safe, responsible AI use and keep a record of that guidance.",
        "Add clear notices for chatbots and a consistent label for AI-generated content.",
        "Keep a simple record of purpose, vendor, configuration and human oversight for each system.",
        "Confirm current dates and guidance on the European Commission's pages, and review at least twice a year."
      ] },
      { h: "Frequently asked questions", p: [
        "Does the EU AI Act apply to a company outside Europe? It can, if the output of your AI system is used in the EU. The test is about where the system's effects land, not just where your office is, so businesses with European customers or users should check.",
        "Are all the deadlines now in December 2027? No. Prohibited practices and AI literacy have applied since February 2025, rules for general-purpose AI model providers since August 2025, and transparency obligations began applying in August 2026. It is mainly many high-risk obligations that have been pushed back, so check the details for your situation.",
        "Do I have to tell customers when content is written by AI? Not for all content. The rules focus on people interacting with AI systems and on AI-generated or manipulated media in specified situations. Check the wording for your use case and err on the side of being open when readers could be misled.",
        "Is using ChatGPT or a similar tool at work covered? It can be. Using a tool is a deployer activity, and the AI literacy expectation and any transparency or high-risk duties depend on what you use it for. Using it to draft internal notes is very different from using it to screen job applicants.",
        "Where can I find the official rules? The European Commission publishes the Act, guidance and timelines on its official AI pages. Use those, or a qualified legal adviser, rather than summaries that may be out of date, including this one."
      ] },
      { h: "Key takeaways", list: [
        "The EU AI Act is risk-based and can apply to businesses outside the EU whose AI output is used in the EU.",
        "AI literacy and the ban on prohibited practices have applied since February 2025, and transparency duties began applying in August 2026.",
        "Many high-risk obligations have been pushed back, with a December 2027 date for numerous uses, but dates have shifted before, so verify them.",
        "A simple inventory, risk classification, staff guidance, transparency notices and records cover most of what a small business needs to do now.",
        "Keep a human genuinely in the loop for decisions about people and ask your AI vendors what documentation they provide."
      ] },
    ],
  },
];
