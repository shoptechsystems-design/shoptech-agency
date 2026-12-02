import type { PostSection } from "./posts";

export const DEPTH_A: Record<string, PostSection[]> = {
  "school-management-system-features": [
    {
      h: "Why the student record matters most",
      p: [
        "Almost every module in a school system reads from the student record. Attendance needs to know which section a child sits in. Fee vouchers need the class, any concessions and the guardian to bill. Report cards need subjects and the academic year. If the record is wrong, the error shows up in several places at once, and staff start to distrust the whole system.",
        "A good design separates facts that stay the same from facts that change each year. A name and date of birth belong to the student. Class, section, roll number and fee plan belong to an enrollment for one academic year. This lets you promote a whole class at year end without overwriting history, so you can still answer what a child paid or scored two years ago.",
        "Ask to see how the system handles awkward cases: a student who leaves mid-term and returns, twins with similar names, separated parents who both need messages, a child who changes section, or a family with an unpaid balance for one sibling. A demo that only shows a tidy new admission tells you very little.",
        "Decide early how each student is identified. A unique admission number that never changes and is never reused is safer than matching on names. Record guardians as their own entries linked to one or more children, so a new phone number is updated once and applies to every sibling."
      ]
    },
    {
      h: "Deciding who can see and change what",
      p: [
        "Write a simple permission table before you configure anything. Put job roles down the side and actions across the top, then mark who can view, add, edit, approve or delete. Doing this on paper first surfaces disagreements while they are still cheap to settle."
      ],
      list: [
        "Class teachers usually need attendance and marks for their own sections, not fee balances for the whole school.",
        "Accounts staff need fee records but rarely need to change grades.",
        "Changes to published results should need approval and leave a note of who changed what and why.",
        "Discounts, fee waivers and cancelled receipts should be limited to a small number of people and appear in a report the principal reviews.",
        "Accounts for staff who leave should be disabled on their last day, with their past entries kept intact."
      ]
    },
    {
      h: "Plan for the busiest days, not the average day",
      p: [
        "School software is quiet for much of the year and then very busy. Fee due dates, admission season and result day put many people into the system at once. A tool that feels quick during a demo with twenty sample students may crawl when every parent opens the portal on the same evening.",
        "Ask the vendor how they test for these peaks, and request a trial loaded with a realistic number of students and several years of records. Try the tasks that happen under pressure: marking attendance for a full class in the first minutes of the day, generating all vouchers for a month, entering marks for an entire grade, and printing report cards in one batch. Time each one and compare it with how long it takes now."
      ]
    },
    {
      h: "What to settle in the contract",
      list: [
        "Who owns the data, and in what format you can export all of it if you leave, including past years and attached documents.",
        "What happens to your data after the agreement ends, and when it is deleted.",
        "How support is reached during school hours, and what counts as urgent, such as a failure on a fee due date.",
        "What is included in setup: data import, report card templates, training and later changes.",
        "How costs change as student numbers grow or as you add campuses.",
        "How and when updates are released, so screens do not change in the middle of exam week."
      ],
      p: [
        "Ask to see these points written into the agreement or its attachments rather than promised during a demo. Also ask for the name of the person who will lead setup, and agree on which tasks your office staff must complete, such as cleaning records and supplying report card samples, and by what date."
      ]
    },
    {
      h: "Check whether it is working after one term",
      p: [
        "Choose a few measures before launch and record where you stand. Useful ones include the time taken to produce monthly fee vouchers, the number of days from the last exam to issued report cards, the share of sections whose attendance is entered by a set time each day, and the number of fee disputes raised by parents.",
        "Review them at the end of the first term. Then sit with a teacher, an office assistant and the accounts clerk and watch them do a routine task. Look for side notebooks and private spreadsheets. They usually mean the system is missing a field, a report or a shortcut that people need. Fix those gaps before adding anything new.",
        "Hold a short year-end rehearsal well before it is needed. Using a test copy, promote students to their next classes, carry forward unpaid balances, close the old fee plan and open the new one. Problems found in a rehearsal are far easier to fix than problems found on the first day of admissions, when parents are waiting at the desk."
      ]
    }
  ],
  "fleet-dispatch-software-guide": [
    {
      h: "Design the load statuses carefully",
      p: [
        "The heart of a dispatch system is a short list of statuses that every load moves through. A typical path is booked, assigned, accepted, at pickup, loaded, in transit, at delivery, delivered, paperwork complete and invoiced. Each step should have one clear meaning and one person or event that triggers it.",
        "Separating delivered from paperwork complete is especially useful. A truck may have finished the job while the signed proof is still sitting in the cab. If the system treats both as done, billing stalls and nobody notices why. Also decide what happens off the normal path: a cancelled load, a refused delivery, a breakdown, or a load handed from one driver to another. These exceptions are where dispatchers spend most of their effort, so ask to see them in any demo.",
        "Record the time and the person for every status change. When a customer questions a late delivery or a waiting charge, that history shows what happened without relying on memory. Allow reason codes for delays, such as traffic, loading wait, breakdown or wrong address, and keep the list short enough that drivers and dispatchers will pick the right one."
      ]
    },
    {
      h: "GPS tracking and automatic updates",
      p: [
        "Location data can come from the driver app, from a tracking unit fitted to the vehicle, or from both. A phone is quick to set up but depends on the driver keeping it charged and the app permitted to run. A fitted unit is steadier and follows the truck rather than the person, but adds hardware and installation.",
        "Geofences, which are virtual boundaries around a pickup or delivery site, can change status automatically when a vehicle arrives or leaves. They save taps, but they can misfire at large yards or where sites sit close together, so let drivers and dispatchers correct them.",
        "Tell drivers plainly what is tracked, when tracking stops and who can see it. Privacy and employment rules differ by place, so check yours. Trust affects adoption as much as screen design does.",
        "Be careful with estimated arrival times shown to customers. A simple calculation from distance may ignore truck routes, rest breaks and site queues. Check how estimates are produced, and let a dispatcher override one when they know better."
      ]
    },
    {
      h: "How to work out profit for each load",
      p: [
        "A load with a high rate is not always a good load. To compare jobs fairly, record the revenue, including extra charges, then subtract the costs tied to that trip: fuel, driver pay, tolls, permits, loading fees and any subcontractor payment. Count the empty miles driven to reach the pickup, since they cost money and earn nothing.",
        "Fixed costs such as insurance, finance payments and office salaries can be spread across days or miles to give a rough cost of keeping a truck working. Add the waiting time as well. A short job that ties up a vehicle all afternoon at a slow dock may be worth less than a longer one that loads quickly. Ask whether the software can capture these inputs per load, or whether you will still be building the picture in a spreadsheet.",
        "Compare the estimate made at booking with the actual result after settlement. A route that is regularly less profitable than expected may be underpriced, or an extra charge may be going unrecorded. Review the few largest gaps each month, find the cause and update your rate sheet or booking checklist."
      ]
    },
    {
      h: "Questions to ask a vendor",
      list: [
        "What exactly can a driver do with no signal, and what happens if the same load is changed in the office before the phone reconnects?",
        "Can dispatchers see when a driver last synced, so old information is not mistaken for current?",
        "How are proof of delivery photos stored, how long are they kept, and can we retrieve them in bulk?",
        "Can we define our own charges and rules without paying for custom work each time?",
        "Which accounting, fuel card and tracking systems connect today, and which would need to be built?",
        "What happens to dispatching if your service is unavailable for an hour?",
        "Can we export all loads, documents and settlement history if we leave?"
      ]
    },
    {
      h: "The first month after launch",
      p: [
        "Keep a written fallback for outages: a daily printout or export of open loads, driver phone numbers and delivery addresses. During the first weeks, hold a brief daily check on loads stuck in one status, missing documents and invoices waiting to go out.",
        "Ask drivers what takes too many taps and fix the worst item quickly. People are far more willing to use a tool when they can see their feedback changing it. Once entries are reliable, compare planned and actual times by customer and site. Repeated long waits at one location give you evidence for a conversation about scheduling or detention charges.",
        "Agree on a date to stop using the old whiteboard or spreadsheet as the main record. Running both for too long means neither is complete. Keep the old records available to read, but enter new loads in one place only."
      ]
    }
  ],
  "how-ai-automation-saves-small-business-time": [
    {
      h: "Plain automation or AI",
      p: [
        "Not every repetitive task needs AI. If the input is always in the same shape and the rule can be written down exactly, ordinary automation is usually cheaper, faster and more predictable. Sending a reminder three days before a due date, or copying a web form into a spreadsheet, needs no language model.",
        "AI earns its place when the input is messy: free-text emails, scanned documents, voice notes or questions phrased a hundred different ways. The trade-off is that it can be confidently wrong. A good design often combines the two. AI reads the message and suggests what it is about, then fixed rules decide what happens next. For example, the model may identify an email as a refund request, but a written rule decides that every refund goes to a person.",
        "Check what you already pay for before adding anything. Accounting, booking, email and help desk tools often include reminders, templates, rules and form routing that nobody has switched on. Using them first costs little and shows which gaps truly need something more."
      ]
    },
    {
      h: "Estimate the saving before you build",
      p: [
        "Use a simple calculation. Multiply how many times the task happens each month by the minutes it takes by hand. Then subtract the minutes people will still spend reviewing results and fixing the cases the tool gets wrong. What remains is the time you actually get back.",
        "Convert that into money using your own staff cost, and set it against the setup effort, any monthly subscription or usage fees, and the time needed to maintain it. A task that happens twice a month rarely justifies a custom build, even if it is annoying. Also count benefits that are harder to price, such as faster replies or fewer missed follow-ups, but list them separately so they do not hide a weak case.",
        "For example, suppose a task happens 200 times a month and takes 6 minutes by hand, which is 20 hours. If review takes 1 minute per item and 20 items need a further 5 minutes of fixing, people still spend 5 hours. The saving is 15 hours a month, before you subtract maintenance time. These are illustrative figures, so replace them with your own timings."
      ]
    },
    {
      h: "Write down what the tool may and may not do",
      p: [
        "Before an automation touches real customers, agree on its limits in plain language. Anyone on the team should be able to read them.",
        "Revisit this list before giving the tool any new ability. Moving from drafting a reply to sending it, or from reading a record to changing it, is a bigger step than it looks. Expand one permission at a time so you can tell what caused a problem."
      ],
      list: [
        "Which information it can read, and which records it can change.",
        "Which actions it can complete alone, and which need approval.",
        "When it must hand over to a person, such as complaints, legal questions, health or safety matters, or anything it is unsure about.",
        "Whether customers are told they are dealing with an automated assistant, and how they reach a human.",
        "Who can switch it off, and how the work gets done while it is off."
      ]
    },
    {
      h: "Questions to ask a tool or service provider",
      list: [
        "Is our data used to train models, and can that be turned off in writing?",
        "Where is data stored, how long is it kept, and how do we delete it?",
        "Can we see a log of what the automation did and why a case was flagged?",
        "What happens when usage grows, and can we set a spending limit?",
        "Can we export our settings, instructions and history if we change providers?",
        "How are we told when the underlying model or behavior changes?"
      ]
    },
    {
      h: "Keep checking after it goes live",
      p: [
        "Automations drift out of step with the business. A supplier changes an invoice layout, you add a new service, or a policy changes while the assistant keeps giving the old answer. Nothing may visibly break.",
        "Keep a small set of real examples with the correct results, including awkward ones, and run them again after any change. Each week at first, then monthly, sample some outputs that were approved without edits and check them closely. Reviewers who see mostly correct results can start clicking approve without reading.",
        "Give one person ownership of the instructions and the source information the tool relies on. When prices, hours or policies change, updating the automation should be part of the same checklist as updating the website.",
        "Make it easy for staff to report a bad result in a few seconds, with the original input attached. Review these reports together and decide whether the fix is better source information, a clearer instruction, a firmer rule or simply returning that type of case to a person."
      ]
    }
  ],
  "why-small-businesses-need-a-crm": [
    {
      h: "Contacts, companies and deals are different things",
      p: [
        "Most CRMs keep three kinds of record, and mixing them up causes trouble later. A contact is a person. A company is the organization they belong to. A deal is a specific opportunity to sell something, with its own value and stage. One customer can have several deals over time, some won and some lost.",
        "Keeping them separate means a repeat customer gets a new deal instead of having the old one reopened and overwritten. You can then see how often people come back and what they bought. If you sell to households, you may not need company records at all. Switch off what does not match your business so the screens stay clear.",
        "Think about relationships that cross these lines. One person may buy for two businesses, or a referrer may send you customers without ever buying. Check that the system can link records and note who referred whom, so that knowledge is not buried in free-text notes.",
        "Activities are a fourth kind of record: calls, messages, meetings and tasks. Attach each one to the right contact and deal so the history reads in order."
      ]
    },
    {
      h: "Make each pipeline stage provable",
      p: [
        "A stage should describe something that has happened, not how hopeful the salesperson feels. Interested is hard to check. Site visit completed or quote sent can be verified by anyone.",
        "For each stage, write one entry condition and one next action. A deal at quote sent might require the amount and date to be recorded, with a follow-up task set. A deal marked lost should require a short reason chosen from a list, such as price, timing, no response or went elsewhere. After a few months those reasons show you where to improve.",
        "Agree on what happens to quiet deals. For example, after a set number of unanswered follow-ups, a deal moves to lost with the reason no response and a reminder to check back later. Choose the number to suit how long your customers normally take to decide."
      ]
    },
    {
      h: "Numbers worth reviewing each week",
      p: [
        "You can work these out from basic records, without advanced reporting. Read them as trends in your own business rather than comparing them with anyone else.",
        "Pick one number to improve at a time and agree on a specific habit that should move it, such as booking the next follow-up before ending a call. Review it with the team for a few weeks. If it does not change, ask what gets in the way, and avoid using the figures only to assign blame, since that encourages people to record less."
      ],
      list: [
        "Open deals with no next action date, which should ideally be none.",
        "Time from a new enquiry to the first reply.",
        "Share of deals that move from one stage to the next, to find where people drop off.",
        "Average number of days a won deal takes from enquiry to payment.",
        "Value won by lead source, compared with what each source costs you."
      ]
    },
    {
      h: "Questions to ask before you commit",
      list: [
        "Can we export contacts, deals, notes and attachments in a usable format at any time?",
        "Which features we saw in the demo require a higher plan or an add-on?",
        "Does it work well on a phone for someone updating a record between visits?",
        "Can we limit who sees, exports or deletes customer data?",
        "How does it detect duplicates when the same person enquires twice through different channels?",
        "How do we record marketing consent and honor a request to stop contact or delete details?"
      ],
      p: [
        "Run a short trial with real enquiries and the people who will use it daily. Ask each of them to add a lead, log a call, find an old conversation and set a reminder without help. Note where they hesitate."
      ]
    },
    {
      h: "Keep the data trustworthy",
      p: [
        "A CRM decays unless someone tends it. Phone numbers change, deals are left open long after they died, and duplicates creep in. Set a short monthly routine: merge duplicates, close or reschedule stale deals, and fill in missing sources and values.",
        "Make the system the place where useful things happen. If quotes are prepared from the deal record and the morning plan comes from the task list, people keep it current because their own work depends on it. Handovers also become simple. When someone is on leave, a colleague can read the history and continue the conversation without asking the customer to explain everything again.",
        "Collect only information you have a clear use for. Every extra required field slows entry and invites guesses, and personal details you store are details you must protect. When you add a field, name the decision or report it supports, and remove it if nobody uses it."
      ]
    }
  ],
  "web-app-vs-mobile-app": [
    {
      h: "Three ways to build a mobile app",
      p: [
        "A native app is written separately for each operating system. It gives the most direct access to device features and platform design, but you maintain two sets of screens and logic. A cross-platform app shares much of the code between Android and iOS, with some platform-specific work where needed. A web app wrapped in an app shell reuses your website inside an installable package, which is quick but can feel less smooth and may be rejected by a store if it offers little beyond the website.",
        "Decide by looking at your hardest requirement. If it involves background location, Bluetooth hardware or heavy graphics, ask developers to build a small proof of that one feature before you choose. It is far cheaper to learn of a limitation in week one than in month four.",
        "Also decide how people will sign in and find the product. Someone who uses it once, such as a guest paying a bill or booking an appointment, is unlikely to install anything. Send them to a web page that works without an account. Keep the app for regular users who gain something from having it on their phone. Many products serve both groups, with a different front door for each."
      ]
    },
    {
      h: "Updates behave differently",
      p: [
        "When you fix a web app, users get the new version the next time they load it. With a store app, the update must pass review and then be installed, and some people delay that for a long time. Several versions of your app can be in use at once.",
        "This has practical consequences. Your server must keep supporting older versions, or the app needs a way to require an update. Prices, rules and wording that change often are better delivered from the server than fixed inside the app. If your business changes its process frequently, this difference alone may favor the web for the parts that change most.",
        "Testing and rollback differ too. A faulty web release can often be reversed quickly. A faulty app release stays on phones until a corrected version is approved and installed. Ask for staged rollouts, where a small share of users receive an update first, and for the ability to switch off a troublesome feature from the server."
      ]
    },
    {
      h: "Compare the cost of ownership, not just the build",
      p: [
        "Ask for estimates covering at least two years. A fair comparison lists each item separately for the web option and the mobile option.",
        "Ask each developer to state what is assumed about offline use, notifications and the number of supported devices. Differences in these assumptions often explain why two estimates for the same idea are far apart."
      ],
      list: [
        "Design and build for each platform, including the admin screens your staff will use.",
        "Testing across browsers, screen sizes and a sensible range of real phones.",
        "Yearly work needed when operating systems and store rules change.",
        "Developer account fees and any store commission that applies to what you sell inside the app.",
        "Hosting, notifications, maps, messaging and other services charged by usage.",
        "Support time for users who have trouble installing, signing in or updating."
      ]
    },
    {
      h: "Questions to ask a developer",
      list: [
        "Which of our requirements cannot be done well on the web, and why?",
        "How much code will be shared between platforms, and what will be written twice?",
        "How will the app behave when the connection drops during a save or a payment?",
        "Will the store accounts, signing keys and source code be in our name?",
        "How will you handle users who are still on an old version?"
      ],
      p: [
        "Ask for a clickable prototype or an early build you can try on your own phone, in the places where your users will really be. A short test there can reveal problems that a meeting room demonstration will not."
      ]
    },
    {
      h: "What to measure before building the second version",
      p: [
        "Decide in advance what would justify more investment. Useful signals include how often people return, how many finish the main task, where they abandon it, and what they ask support for.",
        "Look at which devices visit your web version and whether people hit limits a native app would remove, such as failed uploads with weak signal or missed alerts. Talk to a handful of active users and ask what they do just before and after using your product. A request for an app is worth exploring, but ask what they want it to do. Sometimes the answer is faster sign-in or a home screen icon, which can be solved without a second codebase.",
        "Write the threshold down now, in your own terms. For instance, you might build the app once a group of regular users completes the main task several times a week and reports a problem the web cannot solve."
      ]
    }
  ],
  "shopify-vs-custom-ecommerce": [
    {
      h: "What custom can mean",
      p: [
        "Custom is not one thing. A custom theme changes how a hosted store looks and behaves while the platform still runs checkout. A custom app adds a feature or connects another system. A headless store uses your own front end while a commerce platform handles products, carts and orders behind it. A fully custom build means you own the whole system, though payments still go through a payment provider.",
        "Each step gives more control and more responsibility. Before accepting a proposal, ask which of these it actually is and what you will need to maintain. Two quotes described as a custom store may be for very different things.",
        "Also ask who can change everyday content. If adding a banner, a discount or a product page needs a developer, you will pay in money and delay each time. Request a short demonstration of those tasks being done by someone like the staff member who will run the store.",
        "Ask for this in writing, with a simple list of which parts you would own, which you would rent and who fixes each one when it breaks."
      ]
    },
    {
      h: "Compare costs with your own order numbers",
      p: [
        "Build a small table with two columns, one for each route, covering the same period. For the hosted option, add the subscription, app fees, theme, payment and transaction charges at your expected sales, and occasional developer help. For the custom option, add the build, hosting, monitoring, security updates, payment charges, support and a reserve for new features.",
        "Run it twice: once with your current monthly orders and once with a realistic higher figure. Charges that scale with sales look different at each level. If the custom route only wins in an optimistic forecast, wait. Include your own time too, since deciding, testing and managing a build takes attention away from selling.",
        "Add the cost of failure as well. Ask what an hour without checkout would mean during your busiest period, who would notice and who would fix it. With a hosted platform you mostly wait for the provider, while with your own system you need a named person who is able to respond."
      ]
    },
    {
      h: "Check delivery, returns and stock before checkout design",
      p: [
        "Store problems often appear after the order is placed. Walk through what happens next and see which route handles it with the least manual work.",
        "Write down five real orders from the past, including the messiest ones, and process them in a trial store. Time each step and note anything handled outside the system. This gives you a concrete list to compare with any custom proposal."
      ],
      list: [
        "Can stock stay accurate across the website, a physical shop and any marketplaces you sell on?",
        "Can delivery charges follow your real rules for weight, area and order value?",
        "How are partial shipments, exchanges, refunds and cash on delivery recorded?",
        "Are the payment methods your customers prefer supported where you operate?",
        "Do tax calculations and invoices meet the rules that apply to you?",
        "Can staff correct an order without help from a developer?"
      ]
    },
    {
      h: "Protect yourself if you move later",
      p: [
        "Before launching anywhere, export a sample of products, customers and orders and open the files. Note what is missing. Saved passwords and stored payment cards or subscriptions may not transfer simply, so ask how that would work.",
        "Use a domain you own. Keep original product photos and descriptions outside the platform. When you do move, map every old page address to its new one and set redirects before switching. Test checkout, emails, tax and stock updates with trial orders, and choose a quiet sales period for the change.",
        "Keep a simple record of every app, integration, script and automated email the store relies on, with its purpose and owner. It is easy to forget that a back-in-stock alert or a courier connection exists until it stops working after a move."
      ]
    },
    {
      h: "What to watch after launch",
      p: [
        "Follow the path a buyer takes: visits, product views, items added to cart, checkouts started and orders completed. A sharp drop at one step tells you where to look. Many views with few carts suggests unclear information or pricing. Many abandoned checkouts may point to surprise delivery costs, a missing payment method or a confusing form.",
        "Place a test order on your own phone regularly. Every few months, review each app or integration and ask whether it still earns its fee. Remove the ones that do not, and check that no leftover code stays behind to slow your pages.",
        "Read customer questions as well as reports. Repeated messages about sizing, delivery time or returns show what your product pages fail to explain, and fixing that is usually simpler than changing platforms."
      ]
    }
  ],
  "website-speed-and-seo-basics": [
    {
      h: "What the main speed measures mean",
      p: [
        "Speed reports can look technical, but the three Core Web Vitals describe simple experiences. Largest Contentful Paint is how long it takes for the main thing on the screen to appear. Interaction to Next Paint is how quickly the page visibly responds when someone taps or clicks. Cumulative Layout Shift is how much content jumps around while loading, which is why people sometimes tap the wrong button.",
        "Reports may show lab data, from a simulated test, and field data, from real visitors. Use the lab test to find causes and check a fix right away. Use field data to judge what customers experience, remembering that it updates gradually and a small site may not have enough of it.",
        "Test more than the homepage. Visitors often arrive on a product, service or article page, and each template can have different problems. Check one of each type, and repeat a test a few times because single results can vary.",
        "When you report a problem to a developer, include the page address, the device used, the connection type and a screenshot of the report. This makes the fault much easier to reproduce and confirms later that the same thing was fixed."
      ]
    },
    {
      h: "Match each page to what a searcher wants",
      p: [
        "Before writing a page, search the phrase yourself and look at what appears. If the results are guides, people want to learn. If they are shops or service pages, people are ready to buy. A sales page will struggle where searchers want an explanation.",
        "Give each important topic one strong page. Several thin pages aimed at nearly the same phrase compete with each other and confuse visitors. Find real phrases in the Search Console performance report, in questions customers ask by phone or message, and in the words they use in reviews.",
        "Answer the main question near the top, then add the detail that helps someone act: what is included, who it suits, what affects the price, how long it takes and what to do next. Include photos, examples and advice drawn from your own work, which a generic page cannot offer."
      ]
    },
    {
      h: "Cover the local basics",
      p: [
        "If you serve a particular area, your presence on maps and local results matters alongside your website.",
        "Update opening hours before holidays and remove services you no longer offer. Wrong information wastes a visit and damages trust, even when the website is fast and easy to find."
      ],
      list: [
        "Claim and complete your Google Business Profile with accurate categories, hours and services.",
        "Keep your business name, address and phone number consistent wherever they appear.",
        "Put contact details and service areas in real text on the site, not only inside an image.",
        "Ask satisfied customers for honest reviews and reply to them politely, including critical ones.",
        "Create location pages only where you can say something genuinely specific about that place."
      ]
    },
    {
      h: "Questions to ask a developer or SEO provider",
      list: [
        "Which specific problems did you find, and how will we know they are fixed?",
        "Will you explain the changes and give us access to the accounts and reports?",
        "How will you protect existing page addresses during a redesign?",
        "Who writes the content, and who checks that it is accurate?",
        "How do you earn links, and do you ever pay for them?"
      ],
      p: [
        "Ask for a short written list of problems in priority order, with the expected effort for each. You can then start with changes that affect your most important pages and decline work with no clear purpose. Make sure you can reverse a change if it causes trouble."
      ]
    },
    {
      h: "Judge progress by enquiries, not just rankings",
      p: [
        "A higher position is only useful if it brings the right people. Once a month, note the search phrases and pages gaining or losing clicks, and count the calls, forms, bookings or orders that came from the site. Set up tracking for those actions so you are not guessing.",
        "A page that appears often but is rarely clicked may need a clearer title. A page with visitors but no enquiries may lack prices, proof or an obvious next step. Keep a short log of what you changed and when, so you can connect later movement to your work. Recheck speed after adding any new widget, tracking script or plugin, because gains are easy to lose.",
        "Compare similar periods, since many businesses have seasonal swings. A quiet month may reflect the calendar rather than your website. Be wary of anyone who promises a particular ranking, because no provider controls how a search engine orders results."
      ]
    }
  ],
  "how-to-choose-a-software-development-agency": [
    {
      h: "Understand the pricing model",
      p: [
        "A fixed price works when the scope is clear and unlikely to change. It gives budget certainty, but changes need negotiation and the agency may build in a margin for risk. Time and materials means you pay for work done. It suits projects that will evolve, but you need regular visibility of hours and progress, and ideally a spending cap you must approve to exceed.",
        "A common compromise is a paid discovery phase followed by fixed prices for small releases. Whichever you choose, ask what is excluded. Hosting, third-party services, content entry, data migration and store submission are often assumed by one side and not the other.",
        "To compare proposals fairly, ask each agency to list its assumptions and break the price down by feature or release. A large gap between quotes often means they imagined different things. Send the same clarifying answers to all of them and let them revise."
      ]
    },
    {
      h: "What to put in your brief",
      p: [
        "A useful brief describes the problem more than the screens. Keep it to a few pages.",
        "Include one or two examples of a typical day, written as a short story from the user's point of view. They often reveal steps and exceptions that a feature list leaves out."
      ],
      list: [
        "What the business does and what is going wrong today.",
        "Who will use the system and the main tasks each group needs to finish.",
        "What must be in the first release and what can wait.",
        "Systems it has to connect to and data that must be moved.",
        "Fixed constraints such as a season, a legal requirement or a budget range.",
        "How you will judge success a few months after launch."
      ]
    },
    {
      h: "Check engineering habits without being technical",
      p: [
        "You do not need to read code to ask how it is looked after. Ask whether all code is kept in version control, whether another developer reviews changes, whether there is a test copy separate from the live system, and how a bad release is undone. Ask how backups are made and when a restore was last tried.",
        "Listen for specific, calm answers with examples. Confirm that the domain, hosting, store accounts and code repository will be registered in your company name, with the agency given access. This is easier to arrange on the first day than to recover later.",
        "Ask which parts rely on tools or libraries the agency built for itself, and whether you may keep using them if you leave. Ask what documentation you will receive, and whether another competent developer could set up and run the project from it.",
        "Ask how access to customer data is limited during development, and whether test systems use made-up or masked records instead of live ones. Ask how access is removed when someone leaves the project."
      ]
    },
    {
      h: "Your side of the project",
      p: [
        "Even a strong agency struggles without a client who decides. Name one person who can answer questions, set priorities and accept finished work. Give them real time for it, and involve the staff who will use the system early.",
        "Agree on how fast each side will respond. A schedule can slip because content, sample data or approvals arrived late. Keep a shared list of decisions and requested changes, with the effect on cost and date written beside each one.",
        "Plan time for testing with real situations before each release is accepted. Write down a few examples that must work, including mistakes a user might make, and try them yourself. Feedback is most useful when it states what you did, what you expected and what happened.",
        "Set aside time after launch too, since real use will raise questions and small changes that nobody predicted during planning or testing."
      ]
    },
    {
      h: "Warning signs after you have signed",
      list: [
        "Progress is reported as a percentage, but there is nothing you can try.",
        "The same item stays almost finished for several updates.",
        "Questions stop, even though parts of your process are still unclear.",
        "New costs appear without an earlier written change request.",
        "You cannot get access to the code or accounts when you ask."
      ],
      p: [
        "Raise concerns early and in writing, and ask for a plan with dates for the next working demonstration. Tie the next payment to that demonstration if your agreement allows it."
      ]
    }
  ],
  "erp-vs-spreadsheets-when-to-switch": [
    {
      h: "Put a number on what spreadsheets cost you",
      p: [
        "Feelings about messy files rarely settle a budget decision. For two or four weeks, ask staff to note time spent retyping data, reconciling mismatched figures, searching for the latest version and fixing mistakes. Record direct losses as well, such as emergency purchases, missed invoices, duplicate payments or stock that expired unnoticed.",
        "Turn the time into money using your own staff costs and estimate a yearly figure. Compare it with the full cost of a new system over several years: licenses or build, setup, data cleaning, training, support and the hours your team will spend on the project. Not all lost time will be recovered, so be conservative.",
        "Also note risks that have not yet become losses, such as a pricing formula only one person understands, or a file with no recent backup. List them beside the figure rather than guessing a value, so decision makers can weigh them openly."
      ]
    },
    {
      h: "Consider smaller fixes first",
      p: [
        "A full ERP is not the only alternative to a pile of spreadsheets. If the pain is confined to one area, a focused inventory, accounting or order tool may solve it. A shared online spreadsheet with locked formulas, drop-down lists and change history can also buy time.",
        "The trade-off is integration. Several separate tools are easier to adopt but need to exchange data reliably. If you would still be copying figures between them each day, a connected system is probably the better choice.",
        "Set a review date for any interim fix and write down what would show it has stopped working, such as a second location, many more orders or more people editing the same data. That way a temporary measure does not quietly become permanent."
      ]
    },
    {
      h: "Test vendors with your own scenarios",
      p: [
        "Instead of watching a standard demo, send each vendor a handful of real situations and ask them to show how the system handles them.",
        "Ask who will actually set up the system, since the vendor and the implementation partner may be different companies. Speak to that team, and ask how custom work is carried through future upgrades."
      ],
      list: [
        "A customer order that is shipped in two parts from different warehouses.",
        "A return after the invoice has already been paid.",
        "A supplier delivering less than ordered, or at a different price.",
        "A correction needed in a month that has already been closed.",
        "Your most important management report, produced from sample data.",
        "Each step marked as standard, configurable, custom work or not possible."
      ]
    },
    {
      h: "Decide opening balances and history",
      p: [
        "You do not have to import every old transaction. Many businesses bring in current customers, suppliers, products, unpaid invoices, outstanding orders and counted stock, then keep older spreadsheets as a read-only archive. This reduces effort and keeps old errors out.",
        "Pick a cut-over date, often the start of an accounting period, and agree it with your accountant. Count stock physically close to that date. Check that receivables, payables and stock value match your books before anyone relies on the new figures. Ask your accountant how long old records must be kept.",
        "Rehearse the import at least once before the real date. Note how long it takes and who does each step, and agree on the conditions that would make you postpone, such as totals that do not match."
      ]
    },
    {
      h: "Keep control after go-live",
      p: [
        "Decide who may create products, customers and suppliers, since uncontrolled additions recreate the duplicates you just removed. Write short instructions for daily tasks and use them to train new staff.",
        "Watch a few measures against your starting point: days needed to close the month, differences found in stock counts, orders delayed by wrong information and the number of side spreadsheets still being updated. When someone keeps a private file, ask what it gives them that the system does not. The answer is often a missing report or field that is simple to add.",
        "Review user access every few months and remove permissions that people no longer need, especially after someone changes roles or leaves."
      ]
    }
  ]
};
