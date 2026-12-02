import type { PostSection } from "./posts";

export const DEPTH_B: Record<string, PostSection[]> = {
  "passkeys-and-passwordless-login-for-your-app": [
    {
      h: "Synced passkeys and device-bound passkeys",
      p: [
        "Not every passkey behaves the same way. A synced passkey is copied between a person's devices by a credential manager, such as the one built into their phone or computer, or a separate password manager. Someone who creates it on a phone can often use it on a laptop signed in to the same account, and a replacement phone picks it up after setup. This suits most consumer apps because it is forgiving.",
        "A device-bound passkey stays on one piece of hardware, typically a physical security key. It cannot be copied elsewhere, which gives you tighter control but means losing the key removes that way in. This suits administrators, finance staff and others whose accounts can do serious damage. Ask people in these roles to register at least two keys and store the spare safely.",
        "Your policy can differ by role. Customers may use whatever their device offers, while staff with elevated rights may be required to use a security key. Decide this before launch, because tightening the rules later means asking people to register again."
      ]
    },
    {
      h: "What your system needs to store and show",
      p: [
        "Treat passkeys as a list attached to each account, not a single setting. One person may have a phone, a work laptop and a security key, and each can have its own credential. The account settings page should let them manage that list without contacting support."
      ],
      list: [
        "A readable label for each passkey, so the user can tell the old phone from the new one.",
        "The date it was added and the date it was last used.",
        "A way to remove a passkey that belongs to a lost or sold device.",
        "A notification to the account owner whenever a passkey is added or removed.",
        "A fresh identity check before any change to sign-in methods.",
        "A way to end other active sessions, since removing a passkey does not necessarily sign out a device that is already logged in."
      ]
    },
    {
      h: "Build it yourself or use an identity provider",
      p: [
        "A library gives you control over screens, data and rules, but your team owns the integration, the testing and the updates. A hosted identity provider handles much of that for you, at the price of a recurring fee and some dependence on its design choices. If your team is small and login is not part of what makes your product special, the provider route is usually the simpler one.",
        "One technical detail deserves early attention. A passkey is tied to a website domain. If you later move your login to a different domain, existing passkeys may stop working. Choose the domain deliberately, especially if you run several subdomains, mobile apps or white-labeled sites."
      ]
    },
    {
      h: "Questions to ask a vendor or developer",
      list: [
        "Which browsers, operating systems and mobile platforms have you tested, and what does a user on an unsupported one see?",
        "Do passkeys work in our native mobile app as well as on the website?",
        "Can we export or migrate registered credentials if we change providers, or will users have to register again?",
        "How does support verify someone who has lost every sign-in method?",
        "What is logged when a passkey is added, used or removed, and who can see those logs?",
        "Can we require stronger methods for some roles and not others?"
      ]
    },
    {
      h: "How to measure whether it is working",
      p: [
        "Record a baseline before launch: the share of sign-in attempts that succeed, the time a sign-in takes, the number of password resets and the number of login-related support requests. After launch, compare the same figures for passkey users and password users.",
        "Watch where people drop out. If many see the offer to create a passkey and few accept, the wording or timing needs work. If many accept and later fall back to a password, test sign-in on a second device, which is a common point of confusion. Give support staff a short script covering lost phones, shared computers and signing in on someone else's device, and review recovery requests for signs of impersonation."
      ]
    }
  ],

  "how-much-does-custom-business-software-cost": [
    {
      h: "How an estimate is actually built",
      p: [
        "A sound estimate starts by breaking the project into small pieces of work, such as sign-in, the order form, the report page and the accounting connection. Each piece is estimated for design, building and testing, then work that spans the whole project is added: setup, project management, deployment, documentation and training.",
        "Ask to see that breakdown. A single total tells you nothing about what to cut if it is too high. Ask for a range on uncertain items too. A narrow range suggests the team has done something similar before; a wide one marks a question that should be answered before anyone commits. An integration with an old system that nobody has examined is a typical example."
      ]
    },
    {
      h: "Features that look small but are not",
      p: [
        "Some requests take one line to write and a long time to build well. Spot them early and decide whether you need them in the first release."
      ],
      list: [
        "Working offline, because changes made without a connection must be merged safely later.",
        "Custom permissions, where each user can be allowed or blocked from individual actions.",
        "A report builder that lets users design their own reports.",
        "Several currencies, languages or tax rules.",
        "Live updates, where everyone sees changes instantly.",
        "Editing or canceling something that has already been invoiced, paid or shipped.",
        "Importing files that customers format however they like."
      ]
    },
    {
      h: "Compare the cost with what the problem costs you",
      p: [
        "A budget makes more sense when set against the cost of doing nothing. Estimate the hours staff spend each week on the task, multiply by what an hour of their time costs you, and add the cost of errors such as missed orders, rework or late invoices. Then estimate how much of that the software would realistically remove, which is rarely all of it.",
        "Compare the yearly saving with the build cost plus the yearly running cost. Include benefits that are harder to measure, such as faster replies to customers, but list them separately so they do not inflate the figure. If the case only works under the most hopeful assumptions, shrink the first release or look at an off-the-shelf product."
      ]
    },
    {
      h: "Terms that change the real price",
      p: [
        "Two quotes with the same total can leave you in very different positions. Check these points in writing before you sign."
      ],
      list: [
        "Who owns the source code and designs, and when ownership passes to you.",
        "Whose name the hosting, domain and third-party accounts are in.",
        "How payments are tied to milestones you can see and test.",
        "What counts as a bug fixed for free and what counts as a change you pay for.",
        "How long any warranty period lasts and how quickly serious faults are answered.",
        "What you receive if you end the contract partway through."
      ]
    },
    {
      h: "Keeping the budget on track during the build",
      p: [
        "Ask for working software at short, regular intervals, not one reveal at the end. Try each version with the people who will use it, and report problems while they are still cheap to change. Keep a single list of new ideas, each with an estimate and a decision: now, later or never.",
        "Check spending against progress at every review. If half the budget is gone and much less than half the must-have list works, act then. Move lower-priority items to a later release instead of squeezing testing, which only moves the cost to after launch. After launch, record actual costs against the original estimate, so the next release is planned from your own experience instead of hope."
      ]
    }
  ],

  "devops-and-platform-engineering-for-small-teams": [
    {
      h: "Four measures that show whether you are improving",
      p: [
        "You do not need special software to track progress. A simple log of releases and incidents is enough to follow four widely used delivery measures."
      ],
      list: [
        "Deployment frequency: how often you release to production.",
        "Lead time for changes: how long it takes a finished change to reach users.",
        "Change failure rate: what share of releases cause a problem that needs a fix or rollback.",
        "Time to restore service: how long it takes to recover when a release or system fails."
      ]
    },
    {
      h: "Rollbacks, database changes and feature flags",
      p: [
        "Putting the previous version of the code back is usually straightforward. The database is harder. If a release renames or removes a column, the old code may no longer work against the new structure. A safer pattern is to make changes in stages: add the new field, update the code to use it, move the data, and remove the old field only in a later release once nothing depends on it.",
        "Feature flags help too. A flag is a switch that turns a feature on or off without a new deployment. You can release code quietly, enable it for staff first, and switch it off if something looks wrong. Remove old flags once a feature is settled, or they pile up and make the code harder to follow."
      ]
    },
    {
      h: "Handling incidents without blame",
      p: [
        "Decide who responds when an alert fires, including outside working hours, and be honest about what a small team can sustain. Not every system needs a night-time response. Agree which failures justify waking someone and which can wait until morning.",
        "After a significant incident, write a short review: what happened, how it was noticed, what restored service and what will change. Focus on the gaps in the process, not on who made the mistake. Give each follow-up action an owner and a date, otherwise the same fault tends to return."
      ]
    },
    {
      h: "What a business owner should ask",
      p: [
        "If a developer or agency runs your software, you can judge their practices without reading any code."
      ],
      list: [
        "Can you show me how a change gets from a developer to the live system?",
        "If the last release broke something, how would we undo it, and how long would it take?",
        "When did you last restore a backup to check that it works?",
        "How would you find out that the site is down?",
        "Could another competent developer deploy our system using only your documentation?",
        "Do we control the accounts for the code, hosting and domain?"
      ]
    },
    {
      h: "Secrets and access in your pipeline",
      p: [
        "An automated pipeline holds powerful credentials, so protect it like the live system itself. Keep passwords and keys in the secret store your tools provide, never in the code. Give the pipeline only the permissions it needs, require multi-factor authentication for people who can change it, and remove access promptly when someone leaves.",
        "Turn on automated alerts for known vulnerabilities in the libraries you depend on, and set a regular time to apply updates. Small, frequent updates are far easier to test than a large catch-up after a long gap. Check as well that logs and error reports do not capture passwords, tokens or customer details, since pipelines and monitoring tools are often visible to more people than the live database. If a key is ever exposed, replace it rather than just deleting the line that revealed it, because copies may remain in the history."
      ]
    }
  ],

  "api-first-design-connecting-your-business-systems": [
    {
      h: "What an API contract should settle",
      p: [
        "In an API-first project, the contract is a written description of what each request accepts and returns, agreed before the building starts. Many teams write it in the OpenAPI format, which people can read and tools can use to generate documentation and tests. Business owners do not need to write it, but should help answer the questions behind it."
      ],
      list: [
        "What each thing means: is a customer a person, a company or a delivery address?",
        "Which fields are required and which may be left empty.",
        "Which statuses an order can have and which moves between them are allowed.",
        "What happens when a request is refused, and what message explains why.",
        "Who is allowed to read, create, change or delete each type of record."
      ]
    },
    {
      h: "Preventing duplicates when requests are retried",
      p: [
        "Sometimes a system sends a request, the other side processes it, and the reply is lost. The sender cannot tell whether it worked, so it tries again. Without protection, you get two invoices or two shipments.",
        "The usual protection is called idempotency: sending the same request twice has the same effect as sending it once. The sender attaches a unique reference to each operation, and the receiver checks whether it has already handled that reference. Webhooks need the same care, because they can arrive more than once or out of order. The receiver should also verify that a webhook really came from the expected sender, for example by checking its signature."
      ]
    },
    {
      h: "Changing an API without breaking things",
      p: [
        "Once other systems rely on your API, a careless change can stop them working. Adding a new optional field is usually safe, provided clients ignore fields they do not recognize. Renaming a field, removing one or changing its meaning is not.",
        "For changes that would break existing users, publish a new version and keep the old one running for a stated period. Keep a list of who uses each version, including mobile apps, since some customers update them late or not at all."
      ]
    },
    {
      h: "Questions to ask about a tool before you buy it",
      p: [
        "The easiest time to avoid an integration problem is before signing up for a product."
      ],
      list: [
        "Is the API available on the plan we would buy, or only on a higher one?",
        "Can the API do everything we need, including creating and updating records, not just reading them?",
        "Is there a test environment where we can try it without touching live data?",
        "How much notice is given before an API version is withdrawn?",
        "Can we pull out all of our historical data through the API or an export?"
      ]
    },
    {
      h: "Looking after integrations once they are live",
      p: [
        "An integration is not finished at launch. Passwords and tokens expire, vendors change their APIs and staff add new kinds of orders nobody planned for. Name one person who receives failure alerts and knows what to do with them.",
        "Check regularly that the two sides agree. Compare the number and total value of orders in your store with the invoices in accounting for the same period, and investigate any gap. This simple reconciliation catches silent failures that error logs miss. Make sure staff can see failed items and resend them after fixing the cause, without waiting for a developer."
      ]
    }
  ],

  "low-code-vs-custom-software-which-is-right-for-you": [
    {
      h: "How to estimate cost over several years",
      p: [
        "Put both options on one sheet with a column for each of the next three years. For low-code, include subscription fees at the expected number of users, charges for extra storage, automation runs or premium connectors, time spent building and the cost of any outside help. For custom software, include design and build, hosting, third-party services, maintenance and improvements.",
        "Then run the sheet again with more users than you expect, and again with fewer. Check how the platform counts a user, because occasional users, customers and external partners may be priced differently from staff. The option that looks cheaper for a small team can change places with the other as the audience grows."
      ]
    },
    {
      h: "Run a pilot that tests the hard part",
      p: [
        "Platforms usually look good in a demonstration because demonstrations show what they do easily. Build your pilot around the part you are least sure about: the unusual approval rule, the connection to your accounting system or the screen a technician uses on a phone with a weak signal.",
        "Write down what success means before you start. For example, a new staff member can complete the task without help, the data arrives correctly in the other system, and a user cannot see records belonging to another team. Set a time limit. If you spend it working around the platform, treat that as your answer."
      ]
    },
    {
      h: "Governance: stopping app sprawl",
      p: [
        "Because low-code makes building easy, a business can end up with many small apps that nobody tracks. A few light rules prevent this without removing the benefit."
      ],
      list: [
        "Keep a register of each app, its owner, the data it holds and who uses it.",
        "Name a backup owner so an app does not become orphaned when someone leaves.",
        "Build and own apps under company accounts, never personal ones.",
        "Require a second look before an app stores personal or financial data or is shared outside the company.",
        "Retire apps that are no longer used, after saving any records you must keep."
      ]
    },
    {
      h: "Signs you have outgrown a platform",
      p: [
        "Moving is worth considering when the workarounds start to cost more than the app saves. Watch for staff keeping side spreadsheets because the app cannot hold what they need, changes that now take much longer than they used to, screens that slow down as records grow, repeatedly hitting usage limits, or a subscription bill rising faster than the value you get.",
        "You do not have to move everything at once. You can rebuild the one part that hurts as a custom service and leave the simple forms where they are, provided the platform can exchange data with it reliably."
      ]
    },
    {
      h: "Planning the move before you need it",
      p: [
        "From the start, test the export once and open the files. Check that records stay linked to each other, such as jobs to customers, and that attachments and history come with them. A table export often leaves out automations, permissions and business rules, so describe those in a plain document and update it when they change. That document makes a later rebuild quicker to quote and less likely to miss something your team relies on every day. Agree who will keep it current, and read it through together at least once a year."
      ]
    }
  ],

  "data-privacy-for-web-and-mobile-apps-what-to-get-right": [
    {
      h: "Draw a data map before writing policies",
      p: [
        "A data map is a simple table showing where personal information travels. Without one, a privacy policy is guesswork and a deletion request is easy to complete only partly. Give each type of data a row and record these points."
      ],
      list: [
        "Where it comes from: a form, the device, a payment provider or an imported file.",
        "Why you need it and, where the law requires one, the legal basis for using it.",
        "Where it is stored, including backups, logs, spreadsheets and email inboxes.",
        "Who can access it, both staff and outside services.",
        "How long it is kept and what triggers deletion."
      ]
    },
    {
      h: "Handling a request from a user",
      p: [
        "When someone asks for a copy of their data or wants it deleted, you need a repeatable process. Offer a clear way to make the request, confirm the person's identity without collecting more data than necessary, record the date and check the deadline that applies where they live. Under the GDPR, for example, the usual limit is one month, with extensions possible in some cases.",
        "Use the data map to find every copy. Tell the person what was deleted and what must be kept, with the reason. Backups need a documented approach too, including making sure that restoring an old backup does not quietly bring deleted accounts back into use."
      ]
    },
    {
      h: "App permissions deserve the same care",
      p: [
        "On a phone, access to location, camera, contacts or photos is personal data collection too. Ask at the moment the feature is used, not all at once on first launch, so the reason is obvious. Request the narrowest option that works, such as approximate location or selected photos where the platform offers it.",
        "The app should remain usable if someone says no, wherever the feature allows. A customer who refuses location access can still type a delivery address. App store privacy disclosures must also match what the app and its bundled software kits actually do, so review them whenever you add a kit. After each major release, install the app on a clean device and walk through it as a new user. Note every permission prompt and consent screen, and check that each one still has a purpose you can explain in a sentence."
      ]
    },
    {
      h: "What to check with each outside service",
      list: [
        "Is there a written data processing agreement where the law requires one?",
        "In which countries is the data stored or accessed, and does that affect your obligations?",
        "Does the service use the data for its own purposes, such as advertising or training models?",
        "Can you delete one person's data from it, and how?",
        "How and when will it tell you about a security incident?",
        "What happens to the data when you close the account?"
      ]
    },
    {
      h: "Keep real data out of testing",
      p: [
        "Copies of the live database often end up on developer laptops and test servers, where protection is usually weaker. Use made-up records for testing where you can. If a problem can only be reproduced with real data, limit who gets it, remove or mask identifying details and delete the copy when the work is done. Apply the same care to screenshots and exports attached to support tickets or shared in team chat."
      ]
    }
  ],

  "small-business-cybersecurity-checklist": [
    {
      h: "Protect your domain and email from impersonation",
      p: [
        "Criminals can send messages that appear to come from your company. Three email authentication standards help: SPF lists which servers may send for your domain, DKIM adds a verifiable signature, and DMARC tells receiving servers what to do when checks fail and can send you reports. Ask whoever manages your domain to set up all three, starting DMARC in monitoring mode so legitimate mail is not blocked by mistake.",
        "These do not stop lookalike domains, so staff still need to check addresses. Also secure the account where your domain is registered with multi-factor authentication and automatic renewal. Losing the domain can take your website and email down together."
      ]
    },
    {
      h: "Know what you own",
      p: [
        "You cannot protect a device or account you have forgotten. Keep a simple list and review it every few months."
      ],
      list: [
        "Every laptop, phone and tablet used for work, and who has it.",
        "Every online service holding company or customer data, and who administers it.",
        "Whether each work device has disk encryption and a screen lock turned on.",
        "Whether you can lock or wipe a lost device remotely.",
        "Any equipment or software that no longer receives security updates and needs replacing."
      ]
    },
    {
      h: "A starter routine for the rest of the year",
      p: [
        "Security slips when it is treated as a one-time project. Give one person responsibility and put recurring tasks in the calendar. Each month, check that backups are running and that new starters and leavers have been handled. Each quarter, restore a sample from backup and review administrator access. Once a year, walk through an imagined incident with the team: the main mailbox has been taken over on a Friday afternoon. Who notices, who acts and how do you reach people without that mailbox?",
        "Write down what was unclear and fix it. Keep a printed or offline copy of the incident contacts, since a plan stored only on a locked system is no help. Review the contact list whenever staff or providers change."
      ]
    },
    {
      h: "Questions for your IT or software provider",
      list: [
        "Which security tasks are you responsible for, and which remain ours?",
        "How do you access our systems, and is that access protected by multi-factor authentication?",
        "How quickly are urgent security updates applied?",
        "Would an attacker who took over an administrator account also be able to delete our backups?",
        "What records are kept that would help us work out what happened after an incident?",
        "How long are those records kept, and has anyone checked that they can be read when needed?"
      ]
    }
  ],

  "vibe-coding-and-ai-coding-assistants-risks-for-business": [
    {
      h: "Sort work by what failure would cost",
      p: [
        "Instead of one rule for all AI-written code, match the level of checking to the damage a fault could cause. A throwaway mock-up with invented data needs little review. An internal report that informs decisions needs someone to confirm the numbers against a known source. Anything that moves money, controls access or holds personal data needs full review and testing.",
        "Write down which level applies before work starts, and revisit it when the use changes. A script written for one person on one afternoon can quietly become something the whole company depends on."
      ]
    },
    {
      h: "Extra care with agents that can act",
      p: [
        "Some coding tools do more than suggest text: they run commands, install packages and change files or databases. That saves time, and it also means a wrong step can cause real damage."
      ],
      list: [
        "Give the tool a development copy, not the live system or live data.",
        "Do not leave production passwords or keys where it can read them.",
        "Require a person to approve commands that delete, deploy or change permissions.",
        "Keep everything in version control so changes can be inspected and reversed.",
        "Be aware that text the tool reads, such as a web page or document, can contain instructions designed to mislead it."
      ]
    },
    {
      h: "Checking a prototype you already have",
      p: [
        "If a generated app is already in use, start with a short assessment before deciding whether to repair or rebuild. Ask a developer to check how sign-in works, whether one user can reach another user's records by changing an address or ID, whether secrets are visible in the code sent to the browser, whether the database accepts requests it should refuse, and whether backups exist and can be restored.",
        "Repair usually makes sense when the structure is understandable and the faults are contained. Rebuilding may be wiser when the data model is muddled or each fix breaks something else. In both cases, keep what the prototype taught you about how people actually use it. If real data may already have been exposed, get advice on your notification duties."
      ]
    },
    {
      h: "What to require at handover",
      p: [
        "Ask for evidence you can see, whoever or whatever wrote the code."
      ],
      list: [
        "Source code in a repository your business controls.",
        "Setup instructions that a second developer can follow from a clean machine.",
        "Automated tests, with a demonstration that they run and pass.",
        "A list of outside libraries and services, including their licenses.",
        "A plain explanation of where data is stored and who can reach it.",
        "A named person responsible for security updates after launch."
      ]
    }
  ],

  "cloud-costs-for-small-teams-how-to-stop-overspending": [
    {
      h: "Measure cost per customer or per order",
      p: [
        "A rising bill is not automatically bad. It may simply mean more people are using your product. To tell growth from waste, divide the monthly cost by something the business cares about, such as active customers, orders processed or bookings made.",
        "Track that figure over several months. If it stays level or falls as you grow, your costs are behaving. If it climbs, something is becoming less efficient and deserves a look. Keep fixed items, such as a small always-on database, in mind, because they make the figure look high when volume is low."
      ]
    },
    {
      h: "Guard against sudden spikes",
      p: [
        "Gradual waste is one risk; a runaway bill over a weekend is another. It can come from a loop that calls a paid service repeatedly, automatic scaling with no upper limit, a flood of unwanted traffic or a leaked access key used by someone else."
      ],
      list: [
        "Set a maximum size for anything that scales automatically.",
        "Turn on anomaly alerts if your provider offers them, and send them to more than one person.",
        "Check whether a budget only warns you or actually stops spending, since an alert alone usually does not stop anything.",
        "Rate-limit features that trigger paid calls such as text messages or AI requests.",
        "Protect accounts with multi-factor authentication and keep access keys out of code.",
        "Decide in advance who may shut down a service when costs run away."
      ]
    },
    {
      h: "Weigh the saving against the effort and the risk",
      p: [
        "Rank ideas by how much they would save each month, how long they would take and what could go wrong. Deleting an unused test server is quick and low risk once you confirm nobody needs it. Redesigning a working feature to save a small amount may never repay the developer time.",
        "Be careful with changes that reduce resilience, such as removing a standby database or shortening backup retention. These lower the bill but change what happens on a bad day, so the business owner should make that decision knowingly. Before deleting a disk or snapshot you are unsure about, find its owner."
      ]
    },
    {
      h: "Questions to ask whoever manages your cloud",
      list: [
        "Is the account in our business name, and do we have administrator access?",
        "Can you show last month's bill broken down by product and environment?",
        "What are the three largest costs and why do we need each one?",
        "What would happen to the bill if our traffic were ten times higher?",
        "Which commitments have we signed, and when do they end?",
        "What have you removed or resized recently?"
      ]
    }
  ]
};
