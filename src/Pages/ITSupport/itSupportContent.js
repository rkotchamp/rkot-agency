// All wording, plans and prices for the IT Support page live here.
// "home" is the default; "business" shows when the visitor picks "For business"
// or arrives on /it-support?for=business (use that link in business ads).

export const AUDIENCES = [
  { id: "home", label: "For home" },
  { id: "business", label: "For business" },
];

const SHARED_FAQS = [
  {
    q: "Am I locked in?",
    a: "No. Plans are month-to-month and you can cancel with one email. Annual plans get 2 months free.",
  },
  {
    q: "Are there hidden costs?",
    a: "No. If something is outside your plan, we tell you the price before we start.",
  },
];

export const CONTENT = {
  business: {
    eyebrow: "Website care & tech support",
    headline: "Your website and tech, handled. One flat monthly price.",
    sub: "Website updates, backups and everyday tech support for small businesses. A real person replies within one business hour on critical issues.",
    cta: "Get my free health check",

    problemTitle: "You didn’t start a business to be its IT department.",
    problems: [
      "Your site went down and you heard about it from a customer.",
      "Email is landing in spam and nobody knows why.",
      "Another evening lost Googling a printer or Wi-Fi error.",
      "Your web designer stopped answering after launch.",
    ],
    before: "“Who do we even call?”",
    after: "“Already handled.” You text us, we fix it, you get back to work.",

    includedTitle: "Everything your website and everyday tech need",
    included: [
      { name: "Uptime Watch", text: "We monitor your site around the clock so we hear about problems before your customers do." },
      { name: "Safe Updates", text: "Weekly updates tested first, with a rollback ready, so an update never breaks your site." },
      { name: "Renewal Guard", text: "We track your domain and SSL so your site never goes dark over a missed renewal." },
      { name: "Backup Vault", text: "Nightly backups kept off-site, so one bad day is never the end of your website." },
      { name: "Tech Support Line", text: "Email, Google Workspace or Microsoft 365, passwords, new laptops. Text or email us and we handle it." },
      { name: "Vendor Wrangler", text: "We deal with your host, domain registrar and email provider so you don't have to." },
    ],

    steps: [
      { title: "Free health check", text: "We check your website, domain, backups and email setup and send you a plain-English report." },
      { title: "We fix what's urgent", text: "In your first week we sort the urgent issues and set up monitoring and backups." },
      { title: "Text us whenever", text: "Something not working? Message us. It's covered by your plan." },
    ],

    whyTitle: "We built websites first. Now we keep them, and your tech, running.",
    compare: {
      columns: ["Doing it yourself", "Pay-per-call tech", "Big IT company", "Rkot Care"],
      rows: [
        ["Predictable monthly cost", "No", "No", "Yes", "Yes"],
        ["Website + tech in one place", "No", "No", "Rarely", "Yes"],
        ["Knows your brand & website", "Yes", "No", "No", "Yes"],
        ["Built for teams under 15", "Yes", "Yes", "No", "Yes"],
      ],
    },

    plansTitle: "Pick the plan that fits your team",
    plans: [
      {
        name: "Site Care",
        monthly: 149,
        who: "For businesses that just need their website looked after.",
        features: [
          "Weekly safe updates",
          "Nightly backups",
          "Uptime, SSL & domain monitoring",
          "30 min of small edits a month",
          "Monthly “what we did” report",
          "Reply by next business day",
        ],
        setup: 299,
      },
      {
        name: "Business Care",
        monthly: 349,
        popular: true,
        who: "For an owner and a small team (up to 5 people).",
        features: [
          "Everything in Site Care",
          "60 min of edits + speed tune-up",
          "Email, Google Workspace / Microsoft 365 admin",
          "Passwords, 2-step login & new-hire setup",
          "2 hours of tech support a month",
          "Reply within 4 business hours (1 hour if site or email is down)",
        ],
        setup: 499,
      },
      {
        name: "Priority Care",
        monthly: 649,
        who: "For teams of up to 12 who rely on tech all day.",
        features: [
          "Everything in Business Care",
          "2 hours of edits a month",
          "5 hours of tech support a month",
          "Device support & vendor wrangling",
          "Quarterly tech & brand review",
          "Reply within 1 business hour on critical issues",
        ],
        setup: 799,
      },
    ],

    promiseTitle: "The 1-Hour Promise",
    promise: [
      "On critical issues like your site or email going down, a real person replies within 1 business hour, or we credit half that month.",
      "Not happy after 30 days? We refund your first month. Cancel anytime with one email.",
    ],

    faqs: [
      SHARED_FAQS[0],
      { q: "Will you actually answer?", a: "Yes. A real person replies within your plan's response time during business hours, not an auto-reply." },
      SHARED_FAQS[1],
      { q: "You didn't build my website. Can you still support it?", a: "Yes. Every plan starts with a health check. If your site needs bigger repairs first, we quote them upfront." },
      { q: "I'm not technical. Is that a problem?", a: "Not at all, that's our job. Text or email us like you'd message a friend." },
      { q: "Do you handle servers, compliance or a hacked network?", a: "Our plans cover websites, email, accounts and everyday devices. For servers, compliance or a security incident, we bring in a trusted partner and coordinate it for you." },
    ],

    finalTitle: "Find out how healthy your website and tech really are",

    chat: {
      replyChip: "Replies within 1 business hour",
      resolvedText: "Site back online",
      label: "Example support chat: a client's website goes down and Rkot fixes it within the hour",
      convo: [
        {
          type: "msg", from: "me", time: "10:02 AM",
          // drawn "photo" the customer sends of their screen
          shot: { icon: "site", title: "This site can't be reached", detail: "yourbusiness.com took too long" },
          text: "Our website is down 😩 Customers are calling",
        },
        { type: "typing" },
        { type: "msg", from: "rkot", time: "10:09 AM", text: "On it 🛠️ Checking now." },
        { type: "typing" },
        { type: "msg", from: "rkot", time: "10:31 AM", text: "Fixed ✅ A plugin update failed, so we rolled it back. Your site is live again." },
        { type: "msg", from: "me", time: "10:32 AM", text: "You’re a lifesaver 🙏" },
      ],
    },
  },

  home: {
    eyebrow: "Home tech support",
    headline: "Tech problems? Handled. One flat monthly price.",
    sub: "Friendly, patient support for your phone, laptop, printer and Wi-Fi. Text us and a real person replies the same business day.",
    cta: "Get my free tech check-up",

    problemTitle: "You shouldn’t need a tech degree to use your own devices.",
    problems: [
      "The Wi-Fi keeps dropping in the middle of a video call.",
      "The printer won’t connect, again.",
      "You’re locked out of your email or phone account.",
      "You’re not sure if that text or email is a scam.",
    ],
    before: "“Who can I even ask?”",
    after: "“Already sorted.” You text us, we fix it remotely, you get on with your day.",

    includedTitle: "Everything your devices at home need",
    included: [
      { name: "Device Support", text: "Phones, laptops and tablets. Slow, frozen or just confusing, we sort it out." },
      { name: "Wi-Fi & Printer Fixes", text: "Dropping Wi-Fi, a printer that won't connect, a smart TV that won't stream." },
      { name: "Account Recovery", text: "Locked out of email, Apple ID or Google? We walk you through getting back in." },
      { name: "Scam Check", text: "Send us a screenshot of any suspicious text, email or call and we'll tell you if it's safe." },
      { name: "Virus & Security Check", text: "We check your devices for viruses and set up passwords and 2-step login properly." },
      { name: "New Device Setup", text: "New phone or laptop? We move your photos, contacts and apps across for you." },
    ],

    steps: [
      { title: "Free tech check-up", text: "Tell us about your devices and what's bugging you. We'll tell you what needs fixing." },
      { title: "We fix it remotely", text: "By text, phone or a secure screen-share. No waiting at a repair desk." },
      { title: "Text us whenever", text: "Something not working? Message us. It's covered by your plan." },
    ],

    whyTitle: "Patient, plain-English tech support without leaving home.",
    compare: {
      columns: ["Doing it yourself", "Store repair desk", "A family member", "Rkot Care"],
      rows: [
        ["Fixed without leaving home", "Yes", "No", "Sometimes", "Yes"],
        ["Someone who replies fast", "No", "No", "Sometimes", "Yes"],
        ["Scam & security checks", "No", "Sometimes", "Rarely", "Yes"],
        ["No surprise bills", "Yes", "No", "Yes", "Yes"],
      ],
    },

    plansTitle: "Pick the plan that fits your home",
    plans: [
      {
        name: "Home Care",
        monthly: 39,
        popular: true,
        who: "For one person and their devices.",
        features: [
          "Phone, laptop, tablet & printer support",
          "Wi-Fi fixes",
          "Account & password recovery",
          "Scam & virus checks",
          "1 hour of remote support a month",
          "Reply the same business day",
        ],
        setup: 0,
      },
      {
        name: "Family Care",
        monthly: 69,
        who: "For the whole household (up to 5 people).",
        features: [
          "Everything in Home Care, for everyone at home",
          "2 hours of remote support a month",
          "New device setup",
          "Parental controls & safe browsing setup",
          "Priority replies within 4 business hours",
        ],
        setup: 0,
      },
    ],

    promiseTitle: "The Same-Day Promise",
    promise: [
      "Message us before 3pm on a business day and a real person replies that same day, or we credit half that month.",
      "Not happy after 30 days? We refund your first month. Cancel anytime with one email.",
    ],

    faqs: [
      SHARED_FAQS[0],
      { q: "Will a real person answer?", a: "Yes. A real person replies, not a bot, within your plan's response time during business hours." },
      SHARED_FAQS[1],
      { q: "Do you come to my house?", a: "Our plans are remote: we fix things by text, phone or a secure screen-share. If something needs hands-on repair, we'll tell you upfront." },
      { q: "Is remote screen-sharing safe?", a: "We only connect when you invite us, you can watch everything on your screen, and you can end the session anytime." },
      { q: "I'm really not good with technology.", a: "That's exactly who this is for. No jargon, no rushing. Text us like you'd text a friend." },
    ],

    finalTitle: "Find out what’s slowing your devices down",

    chat: {
      replyChip: "Replies the same business day",
      resolvedText: "Problem solved",
      label: "Example support chat: someone's printer won't connect and Rkot fixes it remotely",
      convo: [
        {
          type: "msg", from: "me", time: "10:02 AM",
          // drawn "photo" the customer sends of their screen
          shot: { icon: "printer", title: "Printer offline", detail: "Check the connection and try again" },
          text: "My laptop won't print and I need my boarding pass 😩",
        },
        { type: "typing" },
        { type: "msg", from: "rkot", time: "10:08 AM", text: "No stress 🛠️ Sending you a secure screen-share link now." },
        { type: "typing" },
        { type: "msg", from: "rkot", time: "10:21 AM", text: "Done ✅ Your printer is connected. Your boarding pass is printing now." },
        { type: "msg", from: "me", time: "10:22 AM", text: "Amazing, thank you 🙏" },
      ],
    },
  },
};
