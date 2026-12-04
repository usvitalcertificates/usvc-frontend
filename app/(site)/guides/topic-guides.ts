import type { GuideFaq, GuideLink, GuideSection } from "./[state]/birth-certificate/guide-types";

/**
 * Cross-state topic guides for high-volume questions that are not tied to a
 * single state ("death certificate cost", "abstract birth certificate",
 * "replace a marriage certificate"). No government fee amounts or agency
 * processing times are stated: those are set by each issuing office. Per the
 * price disclosure policy, USVC prices appear only on the order form.
 */
export interface TopicGuide {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  breadcrumb: string;
  intro: string[];
  quickFacts: { label: string; value: string }[];
  sections: GuideSection[];
  faqs: GuideFaq[];
  sources: GuideLink[];
  sourceChecked: string;
  related: GuideLink[];
}

const CHECKED = "11/27/2026";
const CDC_W2W = {
  label: "CDC: Where to Write for Vital Records",
  href: "https://www.cdc.gov/nchs/w2w/index.htm",
};

export const TOPIC_GUIDES: Record<string, TopicGuide> = {
  "death-certificate-cost": {
    slug: "death-certificate-cost",
    metaTitle: "Death Certificate Cost: Fees Explained by Type",
    metaDescription:
      "What a certified death certificate costs: the agency fee set by each state or county, extra copies, shipping, and USVC’s separate service fee.",
    h1: "How Much Does a Death Certificate Cost?",
    subtitle:
      "Understand the separate charges behind a certified death certificate before you order copies.",
    breadcrumb: "Death certificate cost",
    intro: [
      "The cost of a certified death certificate is set by the state or local office that holds the record, so it differs by state and sometimes by county. Many offices charge one price for the first copy and a different price for each additional copy ordered at the same time.",
      "If you use USVC, our service fee is separate from the agency fee and is shown on the order form before you pay. Agency and shipping charges are billed separately after review and acceptance.",
    ],
    quickFacts: [
      {
        label: "Who sets the agency fee",
        value: "The issuing state or local vital records office",
      },
      { label: "Additional copies", value: "Often priced differently from the first copy" },
      {
        label: "Other charges",
        value: "Shipping, expedited delivery, or vendor fees where offered",
      },
      {
        label: "USVC service fee",
        value: "Separate; shown on the order form before you pay",
      },
      {
        label: "Best first step",
        value: "Check the official fee page for the state where the death occurred",
      },
    ],
    sections: [
      {
        id: "what-you-pay-for",
        heading: "What you are paying for",
        bullets: [
          "Agency fee: charged by the office that searches for and certifies the record. Many offices keep it as a search fee even if no record is found.",
          "Additional copies: estates, banks, insurers and pension plans may each want their own certified copy, so ordering several at once can avoid a second request.",
          "Shipping: tracked or expedited delivery, where offered, is usually an extra charge.",
          "Service fees: online vendors and assistance services, including USVC, charge their own fee in addition to the agency fee.",
        ],
      },
      {
        id: "how-many-copies",
        heading: "How many copies do you need?",
        paragraphs: [
          "Before ordering, list every organization that will ask for proof of death and ask whether it needs to keep an original certified copy or can return it after review. Some accept a photocopy for routine updates.",
          "Also ask whether the organization needs the cause of death shown. Some states issue different versions, and access to the cause-of-death version can be restricted.",
        ],
      },
      {
        id: "find-official-fees",
        heading: "Where to find the official fee",
        paragraphs: [
          "Use the official fee page for the state where the death occurred, not where the person lived. Our state guides link to each official office.",
        ],
        links: [
          { label: "Texas death certificate guide", href: "/guides/texas/death-certificate" },
          { label: "Florida death certificate guide", href: "/guides/florida/death-certificate" },
          { label: "New York death certificate guide", href: "/guides/new-york/death-certificate" },
          {
            label: "California death certificate guide",
            href: "/guides/california/death-certificate",
          },
          { label: "All state certificate guides", href: "/guides" },
        ],
      },
      {
        id: "direct-or-service",
        heading: "Ordering directly vs using a service",
        paragraphs: [
          "You can always request a death certificate directly from the issuing office, which may cost less. USVC is an independent assistance service, not a government agency: we provide a guided application, review your details for missing information before filing, and online order tracking.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why do death certificate fees differ between states?",
        answer:
          "Each state, and in some states each county, sets its own fee for searching and certifying vital records. Check the official office for the state where the death occurred.",
      },
      {
        question: "Is the fee refunded if no record is found?",
        answer:
          "Many offices treat the fee as a search fee and do not refund it when no record is found. Check the issuing office’s policy before ordering.",
      },
      {
        question: "Does USVC’s fee include the government fee?",
        answer:
          "No. The USVC service fee is separate and is shown on the order form before you pay. The agency fee and any shipping charges are billed separately after review and acceptance by the issuing agency.",
      },
      {
        question: "Is a death certificate cheaper if I order it directly?",
        answer:
          "Usually, yes. Ordering directly from the issuing office avoids a service fee. A service may still be useful if you want guided help and a review before filing.",
      },
    ],
    sources: [CDC_W2W],
    sourceChecked: CHECKED,
    related: [
      {
        label: "Abstract vs certified birth certificate",
        href: "/guides/abstract-birth-certificate",
      },
      {
        label: "How to replace a marriage certificate",
        href: "/guides/replace-marriage-certificate",
      },
    ],
  },
  "abstract-birth-certificate": {
    slug: "abstract-birth-certificate",
    metaTitle: "Abstract Birth Certificate vs Certified Long Form",
    metaDescription:
      "What an abstract (short form) birth certificate is, how it differs from a full certified copy, and how to check which one your agency accepts.",
    h1: "What Is an Abstract Birth Certificate?",
    subtitle:
      "Learn the difference between an abstract (short form) and a full certified birth record before you order.",
    breadcrumb: "Abstract birth certificate",
    intro: [
      "An abstract birth certificate, sometimes called a short form, is a certified document that shows selected facts from the birth record, such as the name, date and place of birth. A full certified copy, often called a long form, reproduces more of the original record, which can include parent details.",
      "Which version you need depends on the organization receiving it, not on the state. Always ask that organization before ordering.",
    ],
    quickFacts: [
      { label: "Abstract / short form", value: "Certified summary of selected birth facts" },
      { label: "Long form / full copy", value: "Fuller certified copy of the registered record" },
      { label: "Who decides", value: "The organization that will receive the certificate" },
      { label: "Naming varies", value: "States use different names for each version" },
      {
        label: "Best first step",
        value: "Ask the receiving organization which version it accepts",
      },
    ],
    sections: [
      {
        id: "names-by-state",
        heading: "The same idea, different names by state",
        paragraphs: [
          "States label their products differently. For example, Ohio’s online portal issues an abstract birth certificate, while its mail-in and local-office routes can provide a certified record. Texas offers a long form and a short form, where the short form is a certified abstract.",
        ],
        links: [
          {
            label: "Ohio birth certificate guide: certified vs abstract",
            href: "/guides/ohio/birth-certificate",
          },
          {
            label: "Texas birth certificate guide: long vs short form",
            href: "/guides/texas/birth-certificate",
          },
        ],
      },
      {
        id: "when-full-copy",
        heading: "When a full certified copy is usually safer",
        bullets: [
          "Passport, citizenship, dual-citizenship or other international matters.",
          "Situations where parent names or other record details must be shown.",
          "Genealogy, estate or legal proceedings that rely on the full record.",
        ],
        note: "These are common examples, not rules. Confirm the requirement with the receiving organization.",
      },
      {
        id: "not-a-certificate",
        heading: "Documents that are not certified birth certificates",
        paragraphs: [
          "A hospital souvenir certificate, baptismal record, or an online index entry is not an agency-certified birth certificate, even if it looks official.",
        ],
      },
      {
        id: "order",
        heading: "How to request the right version",
        paragraphs: [
          "Find the state where the birth happened, read its guide, and choose the document type that matches the receiving organization’s requirement. USVC can help you prepare a guided request and review it before filing; you can also apply directly with the official office.",
        ],
        links: [
          { label: "All state certificate guides", href: "/guides" },
          { label: "Find your state", href: "/find-your-state" },
        ],
      },
    ],
    faqs: [
      {
        question: "Is an abstract birth certificate a certified document?",
        answer:
          "Yes, when it is issued by the official vital records office it is certified. It simply contains fewer details than a full copy of the record.",
      },
      {
        question: "Is a short form the same as an abstract?",
        answer:
          "In many states, yes. The labels differ, so check the issuing office’s product description for the details shown.",
      },
      {
        question: "Can I use an abstract for a passport?",
        answer:
          "Check the current U.S. Department of State passport requirements before ordering. When the details required are not shown on an abstract, request a full certified copy instead.",
      },
      {
        question: "Which version should I order if I am unsure?",
        answer:
          "Ask the receiving organization first. If you cannot confirm, a full certified copy is the version accepted most widely.",
      },
      {
        question: "What is a long form birth certificate?",
        answer:
          "A long form birth certificate is a full certified copy of the registered birth record. It usually shows more of the original record than an abstract, such as parent details. Some offices call it a full, standard or vault copy, so check the product description the issuing office uses.",
      },
      {
        question: "Is a certificate of live birth the same as a birth certificate?",
        answer:
          "It depends on who issued it. A decorative certificate from the hospital is a souvenir, not a certified birth certificate. Some states, however, title their official certified birth record a certificate of live birth. If the document was issued by the state or local vital records office and carries its certification, it is a certified birth certificate.",
      },
    ],
    sources: [
      CDC_W2W,
      {
        label: "Ohio Department of Health: how to order certificates",
        href: "https://odh.ohio.gov/know-our-programs/vital-statistics/how-to-order-certificates",
      },
      {
        label: "Texas DSHS: birth records",
        href: "https://www.dshs.texas.gov/vital-statistics/birth-records",
      },
    ],
    sourceChecked: CHECKED,
    related: [
      { label: "Death certificate cost", href: "/guides/death-certificate-cost" },
      {
        label: "How to replace a marriage certificate",
        href: "/guides/replace-marriage-certificate",
      },
    ],
  },
  "replace-marriage-certificate": {
    slug: "replace-marriage-certificate",
    metaTitle: "Get a Certified Copy of Your Marriage Certificate",
    metaDescription:
      "How to get a certified copy of your marriage certificate, or a duplicate if you lost it, from the county or state office that holds the record.",
    h1: "How to Get a Certified Copy of Your Marriage Certificate",
    subtitle:
      "Get a certified copy of your recorded marriage from the office that holds it. You do not need a new license.",
    breadcrumb: "Replace a marriage certificate",
    intro: [
      "If your marriage certificate is lost, damaged or you need another original, you request a new certified copy of the recorded marriage. You do not apply for a new marriage license: a license authorizes a ceremony, while the certificate is the record that the marriage took place.",
      "Marriage records are usually held by the county or local office where the license was issued. Many states also keep a state-level copy for certain years.",
    ],
    quickFacts: [
      { label: "What to request", value: "A certified copy of the recorded marriage" },
      {
        label: "Where it is held",
        value: "Usually the county or local office that issued the license",
      },
      { label: "State copies", value: "Available in many states for certain years" },
      { label: "Have ready", value: "Both names at marriage, date and county of the marriage" },
      { label: "Best first step", value: "Identify the county where the license was issued" },
    ],
    sections: [
      {
        id: "steps",
        heading: "Steps to get a replacement copy",
        bullets: [
          "Find the county and state where the marriage license was issued; this can differ from where the ceremony took place in some states.",
          "Check whether the county office or the state vital records office holds your year of marriage.",
          "Gather both parties’ names as recorded, including prior surnames, and the marriage date.",
          "Check the eligibility and identification rules; some states limit certified copies or keep confidential marriages separate.",
          "Request a certified copy from the official office, or use a guided assistance service.",
        ],
      },
      {
        id: "state-guides",
        heading: "State marriage certificate guides",
        paragraphs: [
          "Each guide links to the official office and explains county vs state records.",
        ],
        links: [
          {
            label: "New York marriage certificate guide",
            href: "/guides/new-york/marriage-certificate",
          },
          {
            label: "New Jersey marriage certificate guide",
            href: "/guides/new-jersey/marriage-certificate",
          },
          { label: "Ohio marriage certificate guide", href: "/guides/ohio/marriage-certificate" },
          {
            label: "Virginia marriage certificate guide",
            href: "/guides/virginia/marriage-certificate",
          },
          {
            label: "California marriage certificate guide",
            href: "/guides/california/marriage-certificate",
          },
          { label: "All state certificate guides", href: "/guides" },
        ],
      },
      {
        id: "stolen",
        heading: "If your certificate was stolen",
        paragraphs: [
          "Ordering a new certified copy does not cancel the old one. If you believe your documents are being misused, contact the issuing office for its guidance.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where do I get a certified copy of my marriage certificate?",
        answer:
          "From the office that holds the recorded marriage. That is usually the county office where the marriage license was issued, and in many states the state vital records office also issues copies for certain years. Your state’s marriage certificate guide names the office.",
      },
      {
        question: "Do I need a new marriage license if I lost my certificate?",
        answer:
          "No. A license is only needed to get married. To replace proof of an existing marriage, request a certified copy of the recorded marriage.",
      },
      {
        question: "Is a duplicate marriage certificate the same as the original?",
        answer:
          "A certified copy issued by the official office is accepted as proof of marriage in the same way. Some organizations specify a particular version, so ask before ordering.",
      },
      {
        question: "Where do I order a copy if I married in another state?",
        answer:
          "Order from the state and county where the marriage license was issued, not where you live now.",
      },
      {
        question: "Can USVC help me get a replacement marriage certificate?",
        answer:
          "Yes, in states where we accept marriage certificate requests. USVC is an independent service, not a government agency. You can also apply directly with the official office.",
      },
    ],
    sources: [CDC_W2W],
    sourceChecked: CHECKED,
    related: [
      { label: "Death certificate cost", href: "/guides/death-certificate-cost" },
      {
        label: "Abstract vs certified birth certificate",
        href: "/guides/abstract-birth-certificate",
      },
    ],
  },
  "how-to-get-death-certificate": {
    slug: "how-to-get-death-certificate",
    metaTitle: "How to Get a Death Certificate: Who Can Order",
    metaDescription:
      "How to get a certified death certificate: which office holds it, who can order, what information and ID you need, and when a funeral home can help.",
    h1: "How to Get a Death Certificate",
    subtitle:
      "Find the right office, confirm you are eligible, and prepare the details you need to request certified copies.",
    breadcrumb: "How to get a death certificate",
    intro: [
      "Death certificates are issued by the vital records office of the state, or in some places the city or county, where the death occurred. The federal government does not issue death certificates.",
      "Most states limit certified copies, especially copies showing the cause of death, to close family members, legal representatives and people who can document a legal interest. Shortly after a death, the funeral director handling arrangements can often order copies for the family.",
    ],
    quickFacts: [
      { label: "Where to order", value: "The vital records office where the death occurred" },
      {
        label: "Who can order",
        value:
          "Commonly immediate family, legal representatives and people with a documented interest",
      },
      {
        label: "Soon after a death",
        value: "In many places the funeral director can order copies",
      },
      {
        label: "Have ready",
        value: "Full name, date and place of death, your relationship and photo ID",
      },
      {
        label: "Best first step",
        value: "Identify the state, and county if needed, where the death occurred",
      },
    ],
    sections: [
      {
        id: "steps",
        heading: "Steps to get a death certificate",
        bullets: [
          "Identify the state, and county if needed, where the death occurred, not where the person lived.",
          "Check that office’s eligibility rules for the version you need, especially if the cause of death must be shown.",
          "Gather the details: the person’s full name, date and place of death, date of birth if known, your relationship and the purpose of the request.",
          "Prepare a valid photo ID and any documents that prove your relationship or legal interest.",
          "Decide how many certified copies you need, then request them from the official office or use a guided service.",
        ],
      },
      {
        id: "who-can-order",
        heading: "Who can order a certified copy",
        paragraphs: [
          "Eligibility is set by each state. A common pattern is the spouse, parent, adult child, sibling, grandparent or grandchild of the person who died, plus legal custodians and estate representatives. Others may need a court order or a document such as a will or insurance policy showing their interest.",
          "Some states issue copies without the cause of death to a wider group of applicants, while copies showing the cause of death stay restricted.",
        ],
      },
      {
        id: "funeral-home",
        heading: "Ordering through the funeral home",
        paragraphs: [
          "In many places the funeral director registers the death and can order certified copies for eligible family members during a period after the death. This is often the quickest route for the first copies. Later copies are ordered from the vital records office.",
        ],
      },
      {
        id: "state-guides",
        heading: "State death certificate guides",
        paragraphs: ["Each guide links to the official office and its eligibility rules."],
        links: [
          { label: "Texas death certificate guide", href: "/guides/texas/death-certificate" },
          { label: "Florida death certificate guide", href: "/guides/florida/death-certificate" },
          { label: "New York death certificate guide", href: "/guides/new-york/death-certificate" },
          { label: "Ohio death certificate guide", href: "/guides/ohio/death-certificate" },
          { label: "All state certificate guides", href: "/guides" },
        ],
      },
    ],
    faqs: [
      {
        question: "Where do I get a death certificate?",
        answer:
          "From the vital records office of the state where the death occurred, or the local office that holds the record. The federal government does not issue death certificates.",
      },
      {
        question: "Who is allowed to get a death certificate?",
        answer:
          "It depends on the state. Commonly, immediate family members, legal representatives and people with a documented legal interest can order certified copies. Copies showing the cause of death are usually the most restricted.",
      },
      {
        question: "Can the funeral home order death certificates for me?",
        answer:
          "Often, yes. In many places the funeral director who handled the arrangements can order copies for eligible family members for a period after the death.",
      },
      {
        question: "What information do I need?",
        answer:
          "Typically the person’s full name, date and place of death, your relationship to them, the reason for the request and a valid photo ID.",
      },
      {
        question: "Can USVC help me get a death certificate?",
        answer:
          "Yes, in states where we accept death certificate requests. USVC is an independent service, not a government agency. You can also apply directly with the official office.",
      },
    ],
    sources: [
      CDC_W2W,
      {
        label: "CDC: guidelines for requesting vital records",
        href: "https://www.cdc.gov/nchs/w2w/guidelines.htm",
      },
      {
        label: "Minnesota Department of Health: death certificates",
        href: "https://www.health.state.mn.us/people/vitalrecords/deathreg/index.html",
      },
      {
        label: "Florida Department of Health: death certificates",
        href: "https://www.floridahealth.gov/certificates/certificates/death/",
      },
      {
        label: "NYC Health: death certificates",
        href: "https://www.nyc.gov/site/doh/services/birth-death-records-death.page",
      },
    ],
    sourceChecked: CHECKED,
    related: [
      { label: "Death certificate cost", href: "/guides/death-certificate-cost" },
      { label: "Apostille for a birth certificate", href: "/guides/apostille-birth-certificate" },
    ],
  },
  "apostille-birth-certificate": {
    slug: "apostille-birth-certificate",
    metaTitle: "Apostille for a Birth Certificate: How It Works",
    metaDescription:
      "How to get an apostille on a US birth certificate: which state office issues it, what copy you need, and what to do for non-Hague countries.",
    h1: "How to Get an Apostille for a Birth Certificate",
    subtitle:
      "Understand who issues the apostille, what kind of birth certificate it can be attached to, and when extra steps apply.",
    breadcrumb: "Apostille for a birth certificate",
    intro: [
      "An apostille is a certificate that authenticates a public document, such as a birth certificate, for use in another country that is a party to the 1961 Hague Apostille Convention. It replaces the longer legalization process.",
      "For a US birth certificate, the apostille comes from the state that issued the certificate, usually its Secretary of State, not from the U.S. Department of State. The apostille is attached to a certified copy of the birth certificate.",
    ],
    quickFacts: [
      { label: "What it does", value: "Authenticates the official’s signature for use abroad" },
      {
        label: "Who issues it",
        value: "The state where the birth certificate was issued, usually the Secretary of State",
      },
      { label: "Document needed", value: "A certified copy of the birth certificate" },
      {
        label: "Non-Hague countries",
        value: "Extra federal or embassy certification may be required",
      },
      {
        label: "Best first step",
        value: "Ask the receiving country which document and certificate version it accepts",
      },
    ],
    sections: [
      {
        id: "steps",
        heading: "Steps to get an apostille",
        bullets: [
          "Confirm whether the destination country is a party to the Hague Apostille Convention.",
          "Get a certified copy of the birth certificate from the vital records office of the state where the birth occurred.",
          "Check the issuing state’s Secretary of State rules on which officials’ signatures it can apostille; some local certificates need an extra county certification first.",
          "Submit the certified copy to that state’s apostille office.",
          "For a non-Hague country, ask whether a U.S. Department of State authentication or embassy legalization is also needed.",
        ],
      },
      {
        id: "which-state",
        heading: "The issuing state must apostille it",
        paragraphs: [
          "State-issued documents are authenticated by officials of the state that issued them. A birth certificate from one state cannot be apostilled by another state’s Secretary of State. The U.S. Department of State authenticates federal documents, not state birth certificates.",
          "An apostille confirms the official signature and seal. It does not verify the accuracy of the information in the record.",
        ],
      },
      {
        id: "which-copy",
        heading: "Which birth certificate copy to use",
        paragraphs: [
          "Apostille offices generally require original certified copies, not photocopies. Some states only apostille signatures of certain officials, such as the State Registrar or county recorder, so a certificate signed by another local official may need extra certification or a new copy. Some states also advise a full long form copy for use abroad.",
        ],
        links: [
          {
            label: "Oregon birth certificate guide (long form for use abroad)",
            href: "/guides/oregon/birth-certificate",
          },
          {
            label: "Washington birth certificate guide",
            href: "/guides/washington/birth-certificate",
          },
          { label: "Ohio birth certificate guide", href: "/guides/ohio/birth-certificate" },
          {
            label: "Abstract vs certified birth certificate",
            href: "/guides/abstract-birth-certificate",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Who issues an apostille for a US birth certificate?",
        answer:
          "The state that issued the birth certificate, usually through its Secretary of State. The U.S. Department of State handles federal documents.",
      },
      {
        question: "Can I get an apostille on a photocopy?",
        answer:
          "Generally, no. State apostille offices such as Washington’s require an original certified copy issued by the vital records office or another authorized official.",
      },
      {
        question: "What if the country is not part of the Hague Convention?",
        answer:
          "You may need additional certification from the U.S. Department of State, the destination country’s embassy, or both. Ask the receiving authority what it requires.",
      },
      {
        question: "Does an apostille confirm the information on my birth certificate?",
        answer:
          "No. It authenticates the signature and seal of the official who certified the document, not the accuracy of its contents.",
      },
      {
        question: "Can USVC get the apostille for me?",
        answer:
          "USVC helps you request the certified birth certificate. The apostille itself is issued by the state’s apostille office after you submit the certified copy.",
      },
    ],
    sources: [
      {
        label: "HCCH: Apostille Section",
        href: "https://www.hcch.net/en/instruments/conventions/specialised-sections/apostille",
      },
      {
        label: "U.S. Department of State: Foreign Affairs Manual, 7 FAM 870",
        href: "https://fam.state.gov/fam/07fam/07fam0870.html",
      },
      {
        label: "Washington Secretary of State: apostille FAQ",
        href: "https://www.sos.wa.gov/corporations-charities/apostilles-program/apostille-frequently-asked-questions",
      },
      {
        label: "California Secretary of State: apostille FAQs",
        href: "https://www.sos.ca.gov/notary/apostille-faqs",
      },
    ],
    sourceChecked: CHECKED,
    related: [
      {
        label: "Abstract vs certified birth certificate",
        href: "/guides/abstract-birth-certificate",
      },
      { label: "How to get a death certificate", href: "/guides/how-to-get-death-certificate" },
    ],
  },
  "copy-of-divorce-decree": {
    slug: "copy-of-divorce-decree",
    metaTitle: "How to Get a Copy of a Divorce Decree",
    metaDescription:
      "How to get a certified copy of a divorce decree from the court that granted it, and when a state divorce certificate or verification is enough.",
    h1: "How to Get a Copy of Your Divorce Decree",
    subtitle:
      "Find the court that holds your decree, choose a certified or plain copy, and know when a divorce certificate will do instead.",
    breadcrumb: "Copy of a divorce decree",
    intro: [
      "A divorce decree is the court order that ended a marriage. Copies come from the clerk of the court in the county or city where the divorce was granted, not from where you live now.",
      "Some states also issue a divorce certificate or verification through their vital records office. It proves that a divorce occurred, but it does not contain the terms of the decree.",
    ],
    quickFacts: [
      {
        label: "Who holds the decree",
        value: "The clerk of the court where the divorce was granted",
      },
      { label: "Certified copy", value: "Dated, signed and stamped by the court clerk" },
      {
        label: "Divorce certificate",
        value: "Issued by some states; proves the divorce, not its terms",
      },
      {
        label: "Have ready",
        value: "Both names, the county, the year and the case number if known",
      },
      { label: "Best first step", value: "Identify the county where the divorce was finalized" },
    ],
    sections: [
      {
        id: "steps",
        heading: "Steps to get a copy of a divorce decree",
        bullets: [
          "Identify the county, or city, and state where the divorce was granted.",
          "Find the clerk of that court; the office name varies by state, such as Clerk of Court, District Clerk, County Clerk or Prothonotary.",
          "Gather both parties’ names, the approximate date and the case number if you have it.",
          "Ask whether you need a certified copy, a plain copy, or an exemplified copy for use in another state.",
          "Request the copy from the court by its listed methods; some courts offer online case search or requests.",
        ],
      },
      {
        id: "decree-vs-certificate",
        heading: "Divorce decree vs divorce certificate",
        paragraphs: [
          "The decree sets out the terms of the divorce, such as property, support and custody arrangements. A divorce certificate, issued by some state vital records offices, shows the names and the date and place of the divorce. It may be enough to change your name or remarry, but not to prove the terms.",
          "Not every state issues divorce certificates, and some issue only a verification letter that is not a legal substitute for the decree. Our state guides explain what each state offers.",
        ],
      },
      {
        id: "certified-copies",
        heading: "Certified, plain and exemplified copies",
        paragraphs: [
          "A certified copy is dated, signed and stamped by the clerk to confirm it is a true copy of the court record. An exemplified copy adds a further authentication and may be needed to record the decree in another state. Plain copies are for reference only.",
        ],
      },
      {
        id: "state-guides",
        heading: "State divorce record guides",
        paragraphs: ["Each guide explains which court or office holds divorce records."],
        links: [
          { label: "Texas divorce certificate guide", href: "/guides/texas/divorce-certificate" },
          {
            label: "Florida divorce certificate guide",
            href: "/guides/florida/divorce-certificate",
          },
          {
            label: "New York divorce certificate guide",
            href: "/guides/new-york/divorce-certificate",
          },
          {
            label: "California divorce certificate guide",
            href: "/guides/california/divorce-certificate",
          },
          { label: "All state certificate guides", href: "/guides" },
        ],
      },
    ],
    faqs: [
      {
        question: "Where do I get a copy of my divorce decree?",
        answer:
          "From the clerk of the court in the county or city where the divorce was granted. The clerk can tell you how to order, what it costs and what information you need.",
      },
      {
        question: "Is a divorce certificate the same as a divorce decree?",
        answer:
          "No. A divorce certificate, issued by some states, proves that a divorce occurred. The decree is the court order with the terms of the divorce.",
      },
      {
        question: "Can I get my divorce decree online?",
        answer:
          "Some courts offer online case search or online copy requests, but many still use mail or in-person requests. Check the court that granted the divorce.",
      },
      {
        question: "Who can get a copy of a divorce decree?",
        answer:
          "It depends on the state and court. In some states divorce records are not open to the public, and copies are limited to the parties or their attorneys.",
      },
      {
        question: "Can USVC help me get divorce records?",
        answer:
          "Yes, in states where we accept divorce certificate requests. USVC is an independent service, not a government agency. You can also contact the court or vital records office directly.",
      },
    ],
    sources: [
      {
        label: "USA.gov: divorce decrees and certificates",
        href: "https://www.usa.gov/divorce-decree",
      },
      CDC_W2W,
      {
        label: "Utah State Courts: divorce records and certified copies",
        href: "https://www.utcourts.gov/en/self-help/case-categories/family/divorce.html",
      },
      {
        label: "Florida Department of Health: divorce certificates",
        href: "https://www.floridahealth.gov/certificates-records/divorce-certificates/",
      },
      {
        label: "Texas DSHS: marriage and divorce records",
        href: "https://www.dshs.texas.gov/vital-statistics/marriage-divorce-records",
      },
    ],
    sourceChecked: "11/28/2026",
    related: [
      {
        label: "How to replace a lost marriage certificate",
        href: "/guides/replace-marriage-certificate",
      },
      {
        label: "How to replace a lost birth certificate",
        href: "/guides/replace-birth-certificate",
      },
    ],
  },
  "replace-birth-certificate": {
    slug: "replace-birth-certificate",
    metaTitle: "How to Replace a Lost Birth Certificate",
    metaDescription:
      "Lost your birth certificate? How to order a new certified copy from the state where you were born, who can order, and what ID you need.",
    h1: "How to Replace a Lost Birth Certificate",
    subtitle:
      "Order a new certified copy from the vital records office of the state where you were born.",
    breadcrumb: "Replace a birth certificate",
    intro: [
      "To replace a lost, damaged or stolen birth certificate, you order a new certified copy from the vital records office of the state or territory where you were born. The federal government does not issue birth certificates.",
      "A new copy is issued from the same registered record. Correcting an error or reflecting a legal name change is a separate amendment process with its own application.",
    ],
    quickFacts: [
      { label: "Where to order", value: "The vital records office of your birth state" },
      {
        label: "Who can order",
        value: "Commonly you, your parents named on the record, or a legal representative",
      },
      { label: "ID", value: "Valid photo ID; some states accept alternatives if you have none" },
      {
        label: "Have ready",
        value: "Full name at birth, date and city or county of birth, parents’ names",
      },
      { label: "Best first step", value: "Check your birth state’s eligibility and ID rules" },
    ],
    sections: [
      {
        id: "steps",
        heading: "Steps to replace a birth certificate",
        bullets: [
          "Identify the state or territory where you were born, not where you live now.",
          "Check that office’s eligibility rules; many states limit certified copies to the person named, parents and legal representatives.",
          "Gather the details: full name at birth, date of birth, city or county of birth and parents’ names.",
          "Prepare valid photo ID; if you have none, ask whether the state accepts a sworn statement or a parent’s ID.",
          "Order the certified copy from the official office, or use a guided service.",
        ],
      },
      {
        id: "no-id",
        heading: "If you have lost your ID too",
        paragraphs: [
          "Many states accept alternatives when you have no photo ID, such as a sworn statement of identity or a notarized letter with a copy of a parent’s photo ID. Check your birth state’s current rules before applying.",
        ],
      },
      {
        id: "corrections",
        heading: "Corrections and name changes are separate",
        paragraphs: [
          "If the certificate has an error or you need it to reflect a legal name change, apply for an amendment through the birth state’s vital records office. This usually requires a separate form and supporting documents such as a certified court order.",
        ],
      },
      {
        id: "stolen",
        heading: "If your birth certificate was stolen",
        paragraphs: [
          "If you think your identity is being misused, report it to the Federal Trade Commission at IdentityTheft.gov and consider fraud alerts or a credit freeze with the credit bureaus.",
        ],
      },
      {
        id: "state-guides",
        heading: "State birth certificate guides",
        paragraphs: ["Each guide links to the official office and its eligibility rules."],
        links: [
          { label: "Texas birth certificate guide", href: "/guides/texas/birth-certificate" },
          { label: "New York birth certificate guide", href: "/guides/new-york/birth-certificate" },
          { label: "Florida birth certificate guide", href: "/guides/florida/birth-certificate" },
          {
            label: "California birth certificate guide",
            href: "/guides/california/birth-certificate",
          },
          { label: "All state certificate guides", href: "/guides" },
        ],
      },
    ],
    faqs: [
      {
        question: "Where do I get a replacement birth certificate?",
        answer:
          "From the vital records office of the state or territory where you were born. The federal government does not issue birth certificates.",
      },
      {
        question: "Can I replace my birth certificate if I live in another state now?",
        answer:
          "Yes. You still order from the state where you were born, usually online or by mail.",
      },
      {
        question: "What do I need to get a copy of my birth certificate?",
        answer:
          "Usually a completed application, a valid photo ID, and the details on the record: your full name at birth, date and city or county of birth, and your parents’ names. If you are ordering for someone else, you may also need proof of your relationship or legal authority. Each state sets its own list, so check your birth state’s guide.",
      },
      {
        question: "What if I don’t have a photo ID?",
        answer:
          "Many states accept alternatives, such as a sworn statement of identity or a notarized letter with a parent’s photo ID. Check your birth state’s rules.",
      },
      {
        question: "Does ordering a new copy fix mistakes on my birth certificate?",
        answer:
          "No. A new copy shows the same registered information. To correct an error, apply for an amendment with the birth state’s vital records office.",
      },
      {
        question: "Can USVC help me replace my birth certificate?",
        answer:
          "Yes, in states where we accept birth certificate requests. USVC is an independent service, not a government agency. You can also apply directly with the official office.",
      },
    ],
    sources: [
      {
        label: "USA.gov: replace a birth certificate",
        href: "https://www.usa.gov/birth-certificate",
      },
      {
        label: "USA.gov: replace lost or stolen vital documents",
        href: "https://www.usa.gov/replace-vital-documents",
      },
      CDC_W2W,
      {
        label: "Florida Department of Health: birth certificates",
        href: "https://www.floridahealth.gov/certificates-records/birth-certificates/",
      },
      {
        label: "Florida Department of Health: amendments and corrections",
        href: "https://www.floridahealth.gov/certificates-records/amendments-and-corrections/",
      },
      { label: "USA.gov: identity theft", href: "https://www.usa.gov/identity-theft" },
    ],
    sourceChecked: "11/28/2026",
    related: [
      {
        label: "Abstract vs certified birth certificate",
        href: "/guides/abstract-birth-certificate",
      },
      { label: "Apostille for a birth certificate", href: "/guides/apostille-birth-certificate" },
    ],
  },
  "birth-certificate-correction": {
    slug: "birth-certificate-correction",
    metaTitle: "How to Correct or Amend a Birth Certificate",
    metaDescription:
      "How to correct an error or amend a birth certificate after a legal name change, including New York State vs New York City rules.",
    h1: "How to Correct or Amend a Birth Certificate",
    subtitle:
      "Fix a recording error or update a birth record after a court order, through the office where the birth was registered.",
    breadcrumb: "Correct a birth certificate",
    intro: [
      "Changes to a birth certificate are made by the vital records office of the state where the birth was registered, or New York City’s Health Department for births in the five boroughs. A local clerk or the state where you live now usually cannot change it.",
      "States distinguish between a correction, which fixes an error made when the record was filed, and an amendment, which reflects a later change such as a court-ordered name change, adoption or parentage. Each needs its own application and supporting documents.",
    ],
    quickFacts: [
      {
        label: "Who makes the change",
        value: "The vital records office where the birth was registered",
      },
      { label: "Correction", value: "Fixes an error made when the record was filed" },
      { label: "Amendment", value: "Reflects a later change, such as a court-ordered name change" },
      {
        label: "Evidence",
        value: "Original or certified documents; photocopies are usually refused",
      },
      {
        label: "Best first step",
        value: "Find the exact correction or amendment form for your birth state",
      },
    ],
    sections: [
      {
        id: "steps",
        heading: "Steps to correct a birth certificate",
        bullets: [
          "Identify where the birth was registered: the state, or New York City for births in the five boroughs.",
          "Decide whether you need a correction of an original error or an amendment for a later change.",
          "Get that office’s application form and its list of required supporting documents.",
          "Gather original or certified documents that prove the correct information; for a name change, a certified court order.",
          "Submit the application with photo ID, then order new certified copies once the change is recorded.",
        ],
      },
      {
        id: "recent-births",
        heading: "Errors found soon after birth",
        paragraphs: [
          "For a birth in the last year, New York State and New York City both say the fastest route may be through the hospital where the child was born. Other states have similar early-correction processes, so check with the birth state.",
        ],
      },
      {
        id: "name-change",
        heading: "Legal name changes",
        paragraphs: [
          "Changing a name on a birth certificate generally requires a certified court order for the name change. A name change by marriage does not change the birth certificate in New York State; you use the marriage record instead.",
        ],
      },
      {
        id: "new-york",
        heading: "New York State vs New York City",
        paragraphs: [
          "New York City’s Health Department handles birth records for the Bronx, Brooklyn, Manhattan, Queens and Staten Island. The New York State Department of Health handles births elsewhere in the state and cannot change New York City records. Local registrars in New York cannot amend birth certificates.",
        ],
        links: [
          { label: "New York birth certificate guide", href: "/guides/new-york/birth-certificate" },
          { label: "Texas birth certificate guide", href: "/guides/texas/birth-certificate" },
          { label: "All state certificate guides", href: "/guides" },
        ],
      },
    ],
    faqs: [
      {
        question: "Who can correct my birth certificate?",
        answer:
          "Only the vital records office where the birth was registered, such as the state health department or, for births in the five boroughs, the New York City Health Department.",
      },
      {
        question: "What is the difference between a correction and an amendment?",
        answer:
          "A correction fixes an error made when the record was filed. An amendment reflects a later change, such as a court-ordered name change, an adoption or a parentage order.",
      },
      {
        question: "Do I need a court order to change my name on my birth certificate?",
        answer:
          "Usually, yes. States such as New York and Texas require a certified copy of the court order for a legal name change.",
      },
      {
        question: "Can I send photocopies of my documents?",
        answer:
          "Generally no. Offices such as New York State and New York City require original documents or certified copies and refuse photocopies and notarized copies.",
      },
      {
        question: "Can USVC correct my birth certificate?",
        answer:
          "No. Corrections and amendments are decided by the vital records office. USVC can help you request new certified copies after the change is recorded.",
      },
    ],
    sources: [
      CDC_W2W,
      {
        label: "New York State DOH: corrections and amendments",
        href: "https://www.health.ny.gov/vital_records/amend_corr.htm",
      },
      {
        label: "New York State DOH: amending a birth certificate",
        href: "https://www.health.ny.gov/vital_records/amend_birth.htm",
      },
      {
        label: "NYC Health: birth certificate corrections",
        href: "https://www.nyc.gov/site/doh/services/birth-death-records-corrections-birth.page",
      },
      {
        label: "Texas DSHS: supporting documentation for record changes",
        href: "https://www.dshs.texas.gov/vital-statistics/requirements-requesting-changing-vital-records/supporting-documentation-record-changes",
      },
    ],
    sourceChecked: "11/28/2026",
    related: [
      {
        label: "How to replace a lost birth certificate",
        href: "/guides/replace-birth-certificate",
      },
      {
        label: "Abstract vs certified birth certificate",
        href: "/guides/abstract-birth-certificate",
      },
    ],
  },
  "marriage-license-vs-certificate": {
    slug: "marriage-license-vs-certificate",
    metaTitle: "Marriage License vs Marriage Certificate",
    metaDescription:
      "The difference between a marriage license and a marriage certificate, and how to get a certified copy of your recorded marriage.",
    h1: "Marriage License vs Marriage Certificate",
    subtitle:
      "A license lets you marry; the recorded certificate proves you did. Here is how to get the copy you need.",
    breadcrumb: "Marriage license vs certificate",
    intro: [
      "A marriage license is the permission to marry, issued before the ceremony. After the ceremony, the officiant returns the completed license to be recorded, and that recorded marriage is what proves you are married.",
      "For legal purposes, such as a name change or benefits, you usually need a certified copy of the recorded marriage. It is not sent automatically in every state; you may need to request it after the license is registered.",
    ],
    quickFacts: [
      { label: "Marriage license", value: "Permission to marry, issued before the ceremony" },
      {
        label: "Marriage certificate",
        value: "Proof that the marriage took place and was recorded",
      },
      { label: "Licenses expire", value: "Commonly within 30 days to a year if unused" },
      {
        label: "Where to get copies",
        value: "The office that issued the license, and in many states the state office",
      },
      {
        label: "Have ready",
        value: "Names at marriage, date, and the city or county of the license",
      },
    ],
    sections: [
      {
        id: "difference",
        heading: "What each document does",
        bullets: [
          "The license authorizes the marriage and is valid only for a limited time and, often, only in the issuing state.",
          "After the ceremony, the completed license is returned and registered by the issuing office.",
          "A certified copy of the registered marriage is what agencies accept as proof of marriage.",
        ],
      },
      {
        id: "where-to-get",
        heading: "Where to get a certified copy",
        paragraphs: [
          "Copies come from the office that issued the license, such as a county or city clerk. In many states the state vital records office also keeps marriage records. Some states, such as Texas, issue certified copies only through the county clerk, while New York City marriages are handled by the Office of the City Clerk rather than the state.",
        ],
        links: [
          {
            label: "New York marriage certificate guide",
            href: "/guides/new-york/marriage-certificate",
          },
          { label: "Texas marriage certificate guide", href: "/guides/texas/marriage-certificate" },
          { label: "All state certificate guides", href: "/guides" },
        ],
      },
      {
        id: "what-you-need",
        heading: "What to have ready",
        paragraphs: [
          "Have both names as recorded on the license, including birth names, the date of marriage, the city or county where the license was issued, and a valid photo ID. Some offices limit recent records to the spouses or people with their authorization.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a marriage license the same as a marriage certificate?",
        answer:
          "No. A marriage license legally allows you to marry. A marriage certificate, or certified copy of the recorded marriage, proves you got married.",
      },
      {
        question: "Does a marriage license expire?",
        answer:
          "Yes. Most licenses expire within 30 days to a year depending on the state. New York State licenses, for example, are valid for 60 days.",
      },
      {
        question: "Where do I get a copy of my marriage certificate?",
        answer:
          "From the office that issued your license, or in many states the state vital records office. Contact the state where you were married, not where you live now.",
      },
      {
        question: "Can USVC help me get a marriage certificate?",
        answer:
          "Yes, in states where we accept marriage certificate requests. USVC is an independent service, not a government agency. You can also apply directly with the official office.",
      },
    ],
    sources: [
      { label: "USA.gov: marriage certificates", href: "https://www.usa.gov/marriage-certificate" },
      {
        label: "New York State DOH: getting married in New York",
        href: "https://www.health.ny.gov/publications/4210/",
      },
      {
        label: "Texas DSHS: marriage and divorce FAQs",
        href: "https://www.dshs.texas.gov/vital-statistics/frequently-asked-questions/marriage-divorce-faqs",
      },
      {
        label: "Sonoma County: marriage certificates",
        href: "https://sonomacounty.gov/administrative-support-and-fiscal-services/clerk-recorder-assessor/clerk-recorder/vital-records/marriage-certificates",
      },
    ],
    sourceChecked: "11/28/2026",
    related: [
      {
        label: "How to replace a lost marriage certificate",
        href: "/guides/replace-marriage-certificate",
      },
      { label: "How to get a copy of a divorce decree", href: "/guides/copy-of-divorce-decree" },
    ],
  },
  "birth-certificate-for-passport": {
    slug: "birth-certificate-for-passport",
    metaTitle: "Birth Certificate for a Passport: What Qualifies",
    metaDescription:
      "Which U.S. birth certificate a passport application needs: the details it must show, the photocopy rule, and what to do if no birth record exists.",
    h1: "What Birth Certificate Do You Need for a U.S. Passport?",
    subtitle:
      "Check that your birth certificate meets the State Department’s requirements before you apply.",
    breadcrumb: "Birth certificate for passport",
    intro: [
      "If you were born in the United States, a U.S. birth certificate is the most common proof of citizenship for a first passport. The U.S. Department of State asks for an original or certified copy that meets a specific list of requirements, so not every document called a birth certificate will qualify.",
      "You also submit a photocopy of the certificate with your application. Before you apply, compare your certificate with the requirements below and order a new certified copy from the state where you were born if yours falls short.",
    ],
    quickFacts: [
      { label: "Document type", value: "Original or certified copy of a U.S. birth certificate" },
      { label: "Issued by", value: "The city, county, or state of birth" },
      {
        label: "Must show",
        value:
          "Full names of you and your parents, date and place of birth, registrar signature and seal",
      },
      {
        label: "Filing date",
        value: "Filed with the registrar within one year of birth, or add secondary evidence",
      },
      {
        label: "Also submit",
        value: "A photocopy of the front, and the back if it has printed information",
      },
    ],
    sections: [
      {
        id: "requirements",
        heading: "What the State Department requires",
        paragraphs: [
          "The instructions for Form DS-11 say a U.S. birth certificate used as proof of citizenship must meet all of the following requirements:",
        ],
        bullets: [
          "Issued by the city, county, or state of birth.",
          "Lists your full name, date of birth, and birthplace.",
          "Lists your parent(s)’ full names.",
          "Lists the date it was filed with the registrar’s office, which must be within one year of birth.",
          "Shows the registrar’s signature and the seal of the issuing authority.",
          "Lists your sex at birth, as stated in the current DS-11 instructions.",
        ],
        note: "Requirements can change. Check the current DS-11 instructions and the State Department’s passport pages before you apply.",
      },
      {
        id: "photocopy",
        heading: "Original, certified copy, and photocopy",
        paragraphs: [
          "Submit the original or a certified copy along with a photocopy of the front, plus the back if it has printed information. The State Department returns your evidence if it is not damaged, altered, or forged, but photocopies are not returned.",
          "If your certificate is lost or damaged, order a new certified copy from the vital records office in the state where you were born.",
        ],
        links: [
          {
            label: "How to replace a birth certificate",
            href: "/guides/replace-birth-certificate",
          },
          { label: "All state certificate guides", href: "/guides" },
        ],
      },
      {
        id: "documents-that-fall-short",
        heading: "Documents that may not meet the requirements",
        bullets: [
          "Abstract or short-form certificates that leave out required details, such as parent names or the filing date.",
          "Hospital birth records, which the DS-11 instructions list only as secondary evidence, not as a birth certificate.",
          "Plain photocopies or uncertified copies without the registrar’s signature and seal.",
        ],
        links: [
          {
            label: "Abstract vs full certified birth certificate",
            href: "/guides/abstract-birth-certificate",
          },
        ],
      },
      {
        id: "no-record",
        heading: "Delayed birth certificates and no birth record",
        paragraphs: [
          "If your birth certificate was filed more than one year after your birth, or if no birth record exists, the DS-11 instructions allow secondary evidence. When there is no record on file, submit a registrar’s letter stating that, along with a combination of early records that show your name, birthdate or birthplace, and the issuing office’s seal or certification where customary.",
        ],
        bullets: [
          "A hospital birth record.",
          "An early baptismal or circumcision certificate.",
          "Early census, school, medical, or family Bible records.",
          "Insurance files or published birth announcements.",
          "Notarized affidavits (or Form DS-10) from older blood relatives who know of your birth, alongside some of the records above.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I use a photocopy of my birth certificate for a passport?",
        answer:
          "No. You must submit the original or a certified copy. You also include a separate photocopy of it, which the State Department keeps.",
      },
      {
        question: "Will I get my birth certificate back?",
        answer:
          "The DS-11 instructions say evidence that is not damaged, altered, or forged is returned to you, and it may arrive in a separate mailing from your passport. Photocopies are not returned.",
      },
      {
        question: "Is a short-form or abstract birth certificate accepted?",
        answer:
          "Only if it shows every required detail, including parent names, the filing date, and the registrar’s signature and seal. If yours does not, order a full certified copy from the state of birth.",
      },
      {
        question: "What if my birth was registered late or there is no record?",
        answer:
          "You can submit secondary evidence, such as early school, medical, or baptismal records. If no record exists, include a letter from the registrar stating that no birth record is on file.",
      },
      {
        question: "Can USVC help me get a birth certificate for my passport?",
        answer:
          "Yes, in states where we accept birth certificate requests. USVC is an independent service, not a government agency, and does not handle passport applications. You can also apply directly with the official vital records office.",
      },
    ],
    sources: [
      {
        label: "U.S. Department of State: Form DS-11 and instructions",
        href: "https://eforms.state.gov/Forms/ds11_pdf.pdf",
      },
      {
        label: "USA.gov: apply for an adult passport",
        href: "https://www.usa.gov/apply-adult-passport",
      },
      { label: "USA.gov: birth certificates", href: "https://www.usa.gov/birth-certificate" },
    ],
    sourceChecked: "11/29/2026",
    related: [
      {
        label: "Abstract vs full certified birth certificate",
        href: "/guides/abstract-birth-certificate",
      },
      { label: "How to replace a birth certificate", href: "/guides/replace-birth-certificate" },
    ],
  },
  "certified-vs-informational-copy": {
    slug: "certified-vs-informational-copy",
    metaTitle: "Certified vs Informational Copy: Which Do You Need?",
    metaDescription:
      "The difference between certified (authorized) and informational copies of vital records, who can order each, and when an informational copy works.",
    h1: "Certified vs Informational Copy of a Vital Record",
    subtitle:
      "Know which version of a birth or death record you can order, and which one the receiving office will accept.",
    breadcrumb: "Certified vs informational copy",
    intro: [
      "Many states issue more than one version of the same vital record. A certified copy, called an authorized copy in California, can be used for legal and identity purposes and is usually limited to the person on the record, close relatives, and others the law allows.",
      "An informational copy shows the same record but is marked so that it cannot be used to establish identity or, in some states, for any legal purpose. It is often easier to get, but it will not work everywhere.",
    ],
    quickFacts: [
      { label: "Certified / authorized copy", value: "Used for legal and identity purposes" },
      {
        label: "Informational copy",
        value: "Marked as not valid for identity or legal use",
      },
      {
        label: "Who can order certified",
        value: "The registrant, qualifying relatives, and others allowed by state law",
      },
      { label: "Naming varies", value: "States use different names and rules for each version" },
      {
        label: "Best first step",
        value: "Ask the receiving organization which version it accepts",
      },
    ],
    sections: [
      {
        id: "california-example",
        heading: "California: authorized vs informational copies",
        paragraphs: [
          "California offers two types of certified copies. An authorized copy can be used to establish the identity of the person on the record. An informational copy contains the same information but carries the legend “Informational, not a valid document to establish identity.” County offices note that both types are considered certified copies.",
          "To get an authorized copy, the applicant completes a sworn statement, signed before a notary public, declaring that they are eligible. Informational copies are for people who cannot obtain an authorized copy under California law and do not require that sworn statement. Some informational copies have signatures and other details redacted.",
        ],
        links: [
          {
            label: "California birth certificate guide",
            href: "/guides/california/birth-certificate",
          },
        ],
      },
      {
        id: "other-states",
        heading: "Other states use different labels",
        paragraphs: [
          "The terms differ by state. Washington, for example, issues certified birth certificates on security paper for legal use only to people with a qualifying relationship, while anyone can request a noncertified informational copy watermarked as not usable for legal purposes. Read the guide for the state where the event happened before you order.",
        ],
        links: [{ label: "All state certificate guides", href: "/guides" }],
      },
      {
        id: "who-can-order",
        heading: "Who can usually order each version",
        bullets: [
          "Certified or authorized copies: the person named on the record, parents or legal guardians, and other relatives or representatives listed in state law. Proof of identity and relationship is often required.",
          "Informational copies: in many states, a wider group, sometimes anyone, with fewer identity or relationship requirements.",
        ],
        note: "Eligibility rules are set by each state. Confirm on the official page before you apply, especially if you are ordering for someone else.",
      },
      {
        id: "when-each-works",
        heading: "When each version is accepted",
        paragraphs: [
          "A certified or authorized copy is the safer choice for identity and legal uses, such as a passport, benefits, court matters, or an apostille for use abroad. An informational copy may be enough for genealogy, personal records, or an agency that only needs to confirm facts. The Social Security Administration, for example, says it accepts both types of California birth certificates as proof of age.",
        ],
        links: [
          {
            label: "Birth certificate for a passport",
            href: "/guides/birth-certificate-for-passport",
          },
          {
            label: "Apostille for a birth certificate",
            href: "/guides/apostille-birth-certificate",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Is an informational copy a certified copy?",
        answer:
          "In California, yes. Both authorized and informational copies are certified copies, but the informational copy is marked as not valid to establish identity. In other states, such as Washington, the informational copy is noncertified.",
      },
      {
        question: "Can I use an informational copy for a passport?",
        answer:
          "Generally no. These uses rely on the record to prove identity or citizenship, so order a certified or authorized copy and confirm the requirement with the receiving agency.",
      },
      {
        question: "Why would I order an informational copy?",
        answer:
          "When you are not eligible for an authorized copy, or when you only need the information, such as for family history. Fewer identity and relationship documents are usually required.",
      },
      {
        question: "Do I need a notarized sworn statement in California?",
        answer:
          "To get an authorized copy, county offices such as San Mateo require a sworn statement signed before a notary public. Informational copies do not require it.",
      },
      {
        question: "Can USVC help me get a certified copy?",
        answer:
          "Yes, in states where we accept requests for that record. USVC is an independent service, not a government agency. You can also apply directly with the official office.",
      },
    ],
    sources: [
      {
        label: "San Mateo County Clerk-Recorder: birth certificates",
        href: "https://smcacre.gov/county-clerk-recorder/birth-certificates",
      },
      {
        label: "Social Security Administration POMS: California birth records",
        href: "https://secure.ssa.gov/POMS.nsf/lnx/0200308012",
      },
      {
        label: "Washington State DOH: birth records",
        href: "https://doh.wa.gov/licenses-permits-and-certificates/vital-records/ordering-vital-record/birth-record",
      },
      { label: "USA.gov: birth certificates", href: "https://www.usa.gov/birth-certificate" },
    ],
    sourceChecked: "11/29/2026",
    related: [
      {
        label: "Abstract vs full certified birth certificate",
        href: "/guides/abstract-birth-certificate",
      },
      { label: "How to replace a birth certificate", href: "/guides/replace-birth-certificate" },
    ],
  },
  "nyc-birth-certificate": {
    slug: "nyc-birth-certificate",
    metaTitle: "NYC Birth Certificate: How to Order a Copy Online",
    metaDescription:
      "How to get a New York City birth certificate for births in the five boroughs: who can order, ID rules, online, mail or appointment, and long form.",
    h1: "How to Get a New York City Birth Certificate",
    subtitle:
      "Births in Manhattan, Brooklyn, Queens, the Bronx and Staten Island are recorded by the city, not New York State. Here is how to order a copy.",
    breadcrumb: "NYC birth certificate",
    intro: [
      "If you were born in one of the five boroughs, your birth certificate comes from the New York City Department of Health and Mental Hygiene (the NYC Health Department), Office of Vital Records. The New York State Department of Health does not issue certificates for New York City births, and the city does not issue them for births in Nassau, Suffolk or any other New York county.",
      "This guide explains who can order an NYC birth certificate, the identification the city accepts, the online, mail and in-person routes, the difference between the short form and the long form, and the extra steps for an apostille. The NYC Health Department’s own pages are the source of truth and can change.",
    ],
    quickFacts: [
      {
        label: "Issuing authority",
        value: "NYC Department of Health and Mental Hygiene, Office of Vital Records",
      },
      {
        label: "Covers",
        value: "Births in Manhattan, Brooklyn, Queens, the Bronx and Staten Island",
      },
      { label: "Births before 1910", value: "NYC Municipal Archives" },
      {
        label: "Who can order",
        value:
          "The person named (18 or older), a parent named on it, or an authorized representative",
      },
      {
        label: "How to order",
        value: "Online through the city’s authorized vendor, by mail, or in person by appointment",
      },
      {
        label: "Copy types",
        value: "Short form for most domestic uses; long form for international uses",
      },
      {
        label: "Corrections",
        value: "Corrections and Amendments Unit, by mail or in person only",
      },
    ],
    sections: [
      {
        id: "nyc-or-state",
        heading: "New York City or New York State?",
        paragraphs: [
          "Start with the place of birth, not where you live now. Births in the five boroughs are recorded by the NYC Health Department. Births anywhere else in New York State are recorded by the New York State Department of Health and local registrars, which have a separate application and rules.",
          "For a birth before 1910 in New York City, the record is held by the NYC Municipal Archives, which takes its own orders. The Health Department’s in-person service covers birth records from 1920 to the present.",
        ],
        links: [
          {
            label: "New York State birth certificates (outside NYC)",
            href: "/guides/new-york/birth-certificate",
          },
          {
            label: "NYC Municipal Archives: historical records",
            href: "https://www1.nyc.gov/site/records/historical-records/order.page",
          },
        ],
      },
      {
        id: "who-can-order",
        heading: "Who can order an NYC birth certificate",
        paragraphs: [
          "The city issues a birth certificate to the person named on it, if 18 or older, or to a parent named on the certificate. An attorney can request a certificate for one of those people using the city’s attorney protocol and a notarized application, and nonprofit organizations serving minors or developmentally disabled adults can apply by mail with supporting documents.",
          "A birth certificate for a person who has died is ordered by mail only. The city lists the relatives who may apply, including a spouse or domestic partner, child, sibling, grandchild, niece or nephew, and a parent when the person died at 18 or younger.",
        ],
      },
      {
        id: "identification",
        heading: "Identification the city accepts",
        paragraphs: [
          "For mail and in-person orders, the city asks for one unexpired photo ID that shows your signature, such as a driver’s license, passport, IDNYC card or military ID.",
          "If you do not have a photo ID, you can instead provide two proofs of your address dated within the last 60 days, such as a utility or telephone bill or mail from a government agency. Check the city’s ordering page for the complete list before you apply.",
        ],
      },
      {
        id: "how-to-order",
        heading: "How to order: online, by mail or in person",
        bullets: [
          "Online: the NYC Health Department says VitalChek is the only vendor it authorizes to take online birth certificate orders. Start from the city’s ordering page to reach it.",
          "By mail: send the city’s Premium Birth Certificate Application with a copy of your ID to the address printed on the form. The city processes its older non-premium application manually, which takes longer.",
          "In person: an appointment is required and is booked through the Health Department’s online scheduling system. In-person service covers records from 1920 to the present.",
          "Email: the city does not accept birth certificate orders by email.",
        ],
        note: "Fees and processing times are set by the city and change. Check the NYC Health Department’s ordering page on the day you apply.",
        links: [
          {
            label: "NYC Health: ordering birth and death records",
            href: "https://www.nyc.gov/site/doh/services/birth-death-records-ordering.page",
          },
        ],
      },
      {
        id: "short-or-long-form",
        heading: "Short form or long form?",
        paragraphs: [
          "The short form is the certificate most people order. It shows the name, date and place of birth, sex and parents’ names, and the city says it serves most domestic purposes.",
          "The long form contains additional information. The city says it is generally used for international purposes such as dual citizenship, international adoption or marriage abroad, for showing the time of birth, and for an apostille. If an agency asks for a specific version, confirm which one before you order.",
        ],
        links: [
          {
            label: "What a passport application needs from a birth certificate",
            href: "/guides/birth-certificate-for-passport",
          },
        ],
      },
      {
        id: "apostille",
        heading: "Using an NYC birth certificate abroad (apostille)",
        paragraphs: [
          "An apostille for an NYC birth certificate takes three steps. First, order a long-form certificate with a Letter of Exemplification from the Health Department, choosing apostille or authentication as the reason when you order online. Second, have the certificate authenticated by the County Clerk at 60 Centre Street in Manhattan. Third, request the apostille or certificate of authentication from the New York State Department of State.",
        ],
        links: [
          {
            label: "New York Department of State: apostilles and authentications",
            href: "https://dos.ny.gov/apostille-or-certificate-authentication",
          },
          {
            label: "How apostilles work for birth certificates",
            href: "/guides/apostille-birth-certificate",
          },
        ],
      },
      {
        id: "corrections",
        heading: "Correcting an NYC birth certificate",
        paragraphs: [
          "Corrections are handled by the Health Department’s Corrections and Amendments Unit using the Birth Certificate Correction Application. Requests are accepted by mail or in person, not online. The person named, if 18 or older, or a parent or legal guardian of a minor can apply.",
          "A legal name change requires a certified court order that includes the full name at birth, the date and place of birth and the certificate number. When you request the amended certificate, you can also ask for a Letter of Exemplification if you will need an apostille.",
        ],
        links: [
          {
            label: "NYC Health: birth certificate corrections",
            href: "https://www.nyc.gov/site/doh/services/birth-death-records-corrections-birth.page",
          },
          {
            label: "How to correct or amend a birth certificate",
            href: "/guides/birth-certificate-correction",
          },
        ],
      },
      {
        id: "usvc-help",
        heading: "How USVC can help",
        paragraphs: [
          "USVC is an independent application assistance service, not a government agency, and you can always order directly from the NYC Health Department. If you use USVC, we review your information for missing details before filing and give you a way to track the request. Our service fee is shown on the order form before you pay; agency and shipping charges are separate.",
        ],
        links: [{ label: "Start a New York request", href: "/state/new-york" }],
      },
    ],
    faqs: [
      {
        question: "Where do I get a New York City birth certificate?",
        answer:
          "From the NYC Department of Health and Mental Hygiene, Office of Vital Records, for births in Manhattan, Brooklyn, Queens, the Bronx and Staten Island. Births before 1910 are held by the NYC Municipal Archives.",
      },
      {
        question: "Can I get an NYC birth certificate from New York State?",
        answer:
          "No. The New York State Department of Health does not issue certificates for births in the five boroughs. It handles births elsewhere in New York State.",
      },
      {
        question: "Can I order an NYC birth certificate online?",
        answer:
          "Yes. The NYC Health Department says VitalChek is the only vendor it authorizes for online birth certificate orders. Start from the city’s ordering page to reach it. Orders are not accepted by email.",
      },
      {
        question: "Who can request an NYC birth certificate?",
        answer:
          "The person named on the certificate if 18 or older, or a parent named on it. Attorneys and certain nonprofit organizations can apply on someone’s behalf under the city’s rules, and listed relatives can order a deceased person’s certificate by mail.",
      },
      {
        question: "What ID do I need for an NYC birth certificate?",
        answer:
          "One unexpired photo ID with your signature, such as a driver’s license, passport, IDNYC card or military ID. Without a photo ID, the city accepts two proofs of address dated within the last 60 days, such as utility bills or government mail.",
      },
      {
        question: "Do I need an appointment to get an NYC birth certificate in person?",
        answer:
          "Yes. In-person service requires an appointment booked through the Health Department’s scheduling system, and it covers records from 1920 to the present.",
      },
      {
        question: "What is the difference between the NYC short form and long form?",
        answer:
          "The short form shows the name, date and place of birth, sex and parents’ names and serves most domestic purposes. The long form has additional information and is generally used for international purposes, the time of birth and apostilles.",
      },
      {
        question: "How do I get an apostille for an NYC birth certificate?",
        answer:
          "Order a long-form certificate with a Letter of Exemplification, have it authenticated by the County Clerk at 60 Centre Street, then request the apostille from the New York State Department of State.",
      },
      {
        question: "How do I correct an NYC birth certificate?",
        answer:
          "Send the Birth Certificate Correction Application to the Health Department’s Corrections and Amendments Unit by mail or in person, with the supporting documents it requires. A name change needs a certified court order.",
      },
      {
        question: "Can USVC order my NYC birth certificate?",
        answer:
          "USVC is an independent assistance service. We can help prepare and review your request and give you tracking; the NYC Health Department decides eligibility and issues the certificate. You can also order directly from the city.",
      },
    ],
    sources: [
      {
        label: "NYC Health: birth and death records",
        href: "https://www.nyc.gov/site/doh/services/birth-death-records.page",
      },
      {
        label: "NYC Health: birth certificates",
        href: "https://www.nyc.gov/site/doh/services/birth-death-records-birth.page",
      },
      {
        label: "NYC Health: ordering birth and death records",
        href: "https://www.nyc.gov/site/doh/services/birth-death-records-ordering.page",
      },
      {
        label: "NYC Health: birth certificate corrections",
        href: "https://www.nyc.gov/site/doh/services/birth-death-records-corrections-birth.page",
      },
      {
        label: "NYC Municipal Archives: historical records",
        href: "https://www1.nyc.gov/site/records/historical-records/order.page",
      },
    ],
    sourceChecked: "12/04/2026",
    related: [
      { label: "New York State birth certificates", href: "/guides/new-york/birth-certificate" },
      {
        label: "How to replace a lost birth certificate",
        href: "/guides/replace-birth-certificate",
      },
      {
        label: "How to correct or amend a birth certificate",
        href: "/guides/birth-certificate-correction",
      },
    ],
  },
  "washington-birth-certificate-apostille": {
    slug: "washington-birth-certificate-apostille",
    metaTitle: "Washington State Birth Certificate Apostille",
    metaDescription:
      "How to apostille a Washington State birth certificate: which copy qualifies, ordering it with the record, or going to the Secretary of State.",
    h1: "How to Get an Apostille for a Washington Birth Certificate",
    subtitle:
      "The Washington Secretary of State issues the apostille. You can have the Department of Health arrange it when you order, or send a certificate you already have.",
    breadcrumb: "Washington birth certificate apostille",
    intro: [
      "An apostille lets a Washington birth certificate be accepted in another country. In Washington, it is issued by the Office of the Secretary of State, not by the Department of Health that issues the birth certificate and not by the U.S. Department of State.",
      "This guide covers which copy of a Washington birth certificate can be apostilled, the two ways to request one, what happens for countries outside the Hague Apostille Convention, and how to contact the Secretary of State. The official Secretary of State and Department of Health pages are the source of truth and can change.",
    ],
    quickFacts: [
      { label: "Issued by", value: "Washington Office of the Secretary of State" },
      {
        label: "Copy that qualifies",
        value: "A certified copy only; informational copies are not eligible",
      },
      {
        label: "Order with the certificate",
        value: "Department of Health by mail, or by phone through VitalChek",
      },
      {
        label: "Already have a certificate",
        value: "Send it directly to the Secretary of State",
      },
      {
        label: "In person",
        value: "Secretary of State offices in Tumwater and Cheney",
      },
      { label: "Valid for", value: "Use outside the United States only" },
    ],
    sections: [
      {
        id: "what-it-is",
        heading: "What a Washington apostille does",
        paragraphs: [
          "The Secretary of State attaches a certificate that confirms the signature of the official on your birth certificate. For countries that belong to the Hague Apostille Convention, that certificate is an apostille. For other countries, it is a certificate of authentication, and the destination country may require further steps with the U.S. Department of State or its embassy.",
          "The Secretary of State decides which certificate you receive based on the destination country you list, so always name the country where the document will be used. An apostille is not used for documents that stay in the United States.",
        ],
      },
      {
        id: "which-copy",
        heading: "Which birth certificate copy can be apostilled",
        paragraphs: [
          "Only a certified copy can receive an apostille. A noncertified informational copy is not eligible, and neither is a photocopy.",
          "A Washington birth certificate must be apostilled by Washington, not by the state where you live now. The Secretary of State also accepts certified copies signed by county officials, so a certified copy from a local health office can qualify.",
        ],
        links: [
          {
            label: "Certified vs informational copies",
            href: "/guides/certified-vs-informational-copy",
          },
        ],
      },
      {
        id: "order-with-certificate",
        heading: "Option 1: request the apostille when you order the certificate",
        paragraphs: [
          "If you do not have a certified copy yet, the Washington Department of Health can coordinate the apostille for you. After it processes the birth certificate order, it forwards the certificate and your apostille request to the Secretary of State, which issues the apostille and returns the document.",
        ],
        bullets: [
          "By mail: use the Department of Health certificate order form and include the country where the document will be used and the number of apostilles you need.",
          "By phone: order through VitalChek, the Department’s phone vendor, at 1-866-687-1464 and tell them you need an apostille.",
        ],
        links: [
          {
            label: "Washington DOH: apostilles for vital records",
            href: "https://doh.wa.gov/licenses-permits-and-certificates/vital-records/apostilles",
          },
          {
            label: "Washington birth certificate guide",
            href: "/guides/washington/birth-certificate",
          },
        ],
      },
      {
        id: "send-to-sos",
        heading: "Option 2: send an existing certificate to the Secretary of State",
        paragraphs: [
          "If you already have a certified Washington birth certificate, go directly to the Secretary of State. Complete the Apostille Authentication Request form, then send it with the original certified certificate and payment made out to the Secretary of State. The Secretary of State also offers in-person service at its offices in Tumwater and Cheney.",
        ],
        note: "Fees, mailing addresses and processing times are set by the Secretary of State and can change. Check its apostille page on the day you apply.",
        links: [
          {
            label: "Washington Secretary of State: apostille services",
            href: "https://www.sos.wa.gov/corporations-charities/apostilles-services-information-resource-page",
          },
        ],
      },
      {
        id: "contact",
        heading: "Contacting the Washington apostille office",
        paragraphs: [
          "The Secretary of State’s apostille staff can be reached at 360-725-0377 (option 3) or by email at apostilles@sos.wa.gov. Questions about ordering the birth certificate itself go to the Department of Health.",
        ],
        links: [
          {
            label: "Washington Secretary of State: apostille FAQ",
            href: "https://www.sos.wa.gov/corporations-charities/apostilles/apostille-frequently-asked-questions",
          },
        ],
      },
      {
        id: "usvc-help",
        heading: "How USVC can help",
        paragraphs: [
          "USVC is an independent application assistance service, not a government agency, and you can always order directly from the Washington Department of Health. If you need a certified Washington birth certificate, we review your information for missing details before filing and give you a way to track the request. Our service fee is shown on the order form before you pay; agency and shipping charges are separate.",
        ],
        links: [{ label: "Start a Washington request", href: "/state/washington" }],
      },
    ],
    faqs: [
      {
        question: "Who issues an apostille for a Washington birth certificate?",
        answer:
          "The Washington Office of the Secretary of State. The Department of Health issues the birth certificate and can forward it to the Secretary of State for you, but it does not issue the apostille.",
      },
      {
        question: "Can I get an apostille on a Washington informational copy?",
        answer:
          "No. Only a certified copy of a Washington birth certificate can be apostilled. Informational copies and photocopies are not eligible.",
      },
      {
        question: "Can I order a Washington birth certificate with an apostille?",
        answer:
          "Yes. Order by mail from the Department of Health with the destination country and number of apostilles on the form, or by phone through VitalChek at 1-866-687-1464 and say you need an apostille.",
      },
      {
        question: "I already have a certified copy. Where do I send it?",
        answer:
          "Send it directly to the Secretary of State with the Apostille Authentication Request form and payment, or visit its office in Tumwater or Cheney.",
      },
      {
        question: "Can a county-issued Washington birth certificate be apostilled?",
        answer:
          "Yes. The Secretary of State accepts certified copies signed by county officials, as well as certified copies from the Department of Health.",
      },
      {
        question: "What if the country is not part of the Hague Convention?",
        answer:
          "The Secretary of State issues a certificate of authentication instead of an apostille. The destination country may then require further steps with the U.S. Department of State or its embassy.",
      },
      {
        question: "Can I use an apostilled birth certificate in another US state?",
        answer:
          "No. An apostille is for use outside the United States. Other states accept a certified copy without one.",
      },
      {
        question:
          "I live in another state. Can my state apostille my Washington birth certificate?",
        answer:
          "No. A Washington birth certificate must be apostilled by the Washington Secretary of State, wherever you live now.",
      },
    ],
    sources: [
      {
        label: "Washington Secretary of State: apostille services",
        href: "https://www.sos.wa.gov/corporations-charities/apostilles-services-information-resource-page",
      },
      {
        label: "Washington Secretary of State: apostille FAQ",
        href: "https://www.sos.wa.gov/corporations-charities/apostilles/apostille-frequently-asked-questions",
      },
      {
        label: "Washington DOH: apostilles for vital records",
        href: "https://doh.wa.gov/licenses-permits-and-certificates/vital-records/apostilles",
      },
    ],
    sourceChecked: "12/04/2026",
    related: [
      { label: "Washington birth certificate guide", href: "/guides/washington/birth-certificate" },
      {
        label: "How apostilles work for birth certificates",
        href: "/guides/apostille-birth-certificate",
      },
      {
        label: "Ohio birth certificate apostille",
        href: "/guides/ohio-birth-certificate-apostille",
      },
    ],
  },
  "ohio-birth-certificate-apostille": {
    slug: "ohio-birth-certificate-apostille",
    metaTitle: "Ohio Birth Certificate Apostille: How to Get One",
    metaDescription:
      "How to get an apostille for an Ohio birth certificate from the Ohio Secretary of State: which copy qualifies, the request form, and how to submit it.",
    h1: "How to Get an Apostille for an Ohio Birth Certificate",
    subtitle:
      "The Ohio Secretary of State issues apostilles and authentications. Here is which birth certificate it accepts and how to send your request.",
    breadcrumb: "Ohio birth certificate apostille",
    intro: [
      "An apostille lets an Ohio birth certificate be accepted in another country. In Ohio, apostilles and authentications are issued by the Ohio Secretary of State, not by the Ohio Department of Health that issues the birth certificate.",
      "This guide covers which Ohio birth certificate the Secretary of State accepts, the request form, how to submit by mail or in person, and what happens for countries outside the Hague Apostille Convention. The Secretary of State’s own pages and form are the source of truth and can change.",
    ],
    quickFacts: [
      { label: "Issued by", value: "Ohio Secretary of State, Client Service Center" },
      {
        label: "Copy that qualifies",
        value: "A birth certificate certified by the Ohio Department of Health",
      },
      { label: "Form", value: "Authentication/Apostille Request Form (Form 8003)" },
      { label: "How to submit", value: "By mail, or in person at the Secretary of State’s office" },
      { label: "Payment", value: "Check, money order or credit card authorization form; no cash" },
      { label: "Valid for", value: "Use outside the United States only" },
    ],
    sections: [
      {
        id: "what-it-is",
        heading: "Apostille or authentication?",
        paragraphs: [
          "The Ohio Secretary of State issues an apostille when the document is going to a country that belongs to the Hague Apostille Convention, and an authentication when it is going to a country that does not. The Secretary of State decides which one you receive based on the destination country you list on the form.",
          "A document authenticated for a non-Hague country may need further steps with the U.S. Department of State Office of Authentications. Neither an apostille nor an authentication is used for documents that stay in the United States.",
        ],
      },
      {
        id: "which-copy",
        heading: "Which Ohio birth certificate the Secretary of State accepts",
        paragraphs: [
          "The Secretary of State’s request form lists birth and death certificates certified by the Ohio Department of Health among the documents it accepts. The document must carry the original or facsimile signature of a public official acting in an official capacity, and only documents issued by an Ohio official qualify.",
          "Ohio’s online ordering portal issues an abstract birth certificate, while the mail-in route can provide a certified record. If you need an apostille, order the certified record the destination country expects before you apply. Do not detach or alter the certificate.",
        ],
        links: [
          { label: "Ohio birth certificate guide", href: "/guides/ohio/birth-certificate" },
          {
            label: "What is an abstract birth certificate?",
            href: "/guides/abstract-birth-certificate",
          },
        ],
      },
      {
        id: "how-to-apply",
        heading: "How to request the apostille",
        bullets: [
          "Complete the Authentication/Apostille Request Form, including the country where the document will be used and the number of documents.",
          "Include the certified birth certificate.",
          "Include payment by check, money order or a credit card authorization form. Do not send cash, and foreign checks are not accepted.",
          "Include a self-addressed stamped envelope or a prepaid express delivery label for the return.",
          "Mail everything to: Ohio Secretary of State, Client Service Center, 180 Civic Center Dr., Columbus, OH 43215-4138.",
        ],
        paragraphs: [
          "The Secretary of State says documents can also be delivered in person to its office if you need faster service. The office does not translate documents.",
        ],
        note: "Fees and processing times are set by the Secretary of State and can change. Check its apostille page and the current form on the day you apply.",
        links: [
          {
            label: "Ohio Secretary of State: authentications and apostilles",
            href: "https://www.ohiosos.gov/records/authentications-and-apostilles",
          },
          {
            label: "Authentication/Apostille Request Form (PDF)",
            href: "https://www.ohiosos.gov/assets/r-authentication-apostille-request-form.pdf",
          },
        ],
      },
      {
        id: "born-abroad",
        heading: "Born abroad to US citizen parents?",
        paragraphs: [
          "A Consular Report of Birth Abroad is a federal document, not an Ohio record, so the Ohio Secretary of State cannot apostille it. The Secretary of State directs these requests to U.S. Department of State Passport Services.",
        ],
      },
      {
        id: "contact",
        heading: "Contacting the Ohio Secretary of State",
        paragraphs: [
          "The Client Service Center can be reached at 614-728-9200 (central Ohio) or 877-767-3453 (toll free), or by email at Records@OhioSoS.gov.",
        ],
        links: [
          {
            label: "Ohio Secretary of State: apostille FAQ",
            href: "https://www.ohiosos.gov/records/authentications-and-apostilles/frequently-asked-questions",
          },
        ],
      },
      {
        id: "usvc-help",
        heading: "How USVC can help",
        paragraphs: [
          "USVC is an independent application assistance service, not a government agency, and you can always order directly from the Ohio Department of Health. If you need a certified Ohio birth certificate, we review your information for missing details before filing and give you a way to track the request. Our service fee is shown on the order form before you pay; agency and shipping charges are separate.",
        ],
        links: [{ label: "Start an Ohio request", href: "/state/ohio" }],
      },
    ],
    faqs: [
      {
        question: "Who issues an apostille for an Ohio birth certificate?",
        answer:
          "The Ohio Secretary of State. The Ohio Department of Health issues the birth certificate, but the apostille comes from the Secretary of State’s Client Service Center.",
      },
      {
        question: "Which Ohio birth certificate can be apostilled?",
        answer:
          "The Secretary of State’s request form lists birth certificates certified by the Ohio Department of Health. The document must carry the signature of an Ohio public official, so photocopies are not accepted.",
      },
      {
        question: "Where do I mail an Ohio apostille request?",
        answer:
          "To the Ohio Secretary of State, Client Service Center, 180 Civic Center Dr., Columbus, OH 43215-4138, with the request form, the certificate, payment and a return envelope or prepaid label.",
      },
      {
        question: "Can I get an Ohio apostille in person?",
        answer:
          "Yes. The Secretary of State says documents can be delivered in person to its office in Columbus if you need faster service.",
      },
      {
        question: "How can I pay for an Ohio apostille?",
        answer:
          "By check, money order or a credit card authorization form. The Secretary of State does not accept cash or foreign checks. Check the current form for the amount.",
      },
      {
        question: "What if the country is not part of the Hague Convention?",
        answer:
          "The Ohio Secretary of State issues an authentication instead of an apostille. The destination country may also require a step with the U.S. Department of State Office of Authentications.",
      },
      {
        question: "Can Ohio apostille a Consular Report of Birth Abroad?",
        answer:
          "No. It is a federal document. The Ohio Secretary of State directs these requests to U.S. Department of State Passport Services.",
      },
      {
        question: "Does the Ohio Secretary of State translate documents?",
        answer:
          "No. The office does not provide translations. Check whether the destination country requires a certified translation.",
      },
    ],
    sources: [
      {
        label: "Ohio Secretary of State: authentications and apostilles",
        href: "https://www.ohiosos.gov/records/authentications-and-apostilles",
      },
      {
        label: "Ohio Secretary of State: apostille FAQ",
        href: "https://www.ohiosos.gov/records/authentications-and-apostilles/frequently-asked-questions",
      },
      {
        label: "Ohio Secretary of State: Form 8003 request form (PDF)",
        href: "https://www.ohiosos.gov/assets/r-authentication-apostille-request-form.pdf",
      },
    ],
    sourceChecked: "12/04/2026",
    related: [
      { label: "Ohio birth certificate guide", href: "/guides/ohio/birth-certificate" },
      {
        label: "How apostilles work for birth certificates",
        href: "/guides/apostille-birth-certificate",
      },
      {
        label: "Washington birth certificate apostille",
        href: "/guides/washington-birth-certificate-apostille",
      },
    ],
  },
  "georgia-delayed-birth-certificate": {
    slug: "georgia-delayed-birth-certificate",
    metaTitle: "Georgia Delayed Certificate of Birth: How to File",
    metaDescription:
      "How to file a Georgia delayed certificate of birth if a birth was never recorded: who can apply, the evidence Georgia requires, and what happens next.",
    h1: "How to Get a Delayed Certificate of Birth in Georgia",
    subtitle:
      "If a Georgia birth was never registered, a delayed certificate of birth creates the record. Here is who can apply and the evidence the state requires.",
    breadcrumb: "Georgia delayed birth certificate",
    intro: [
      "A delayed certificate of birth is for a person born in Georgia whose birth was never recorded. It is filed with the Georgia Department of Public Health, State Office of Vital Records, under the state’s vital records rules (Ga. Comp. R. & Regs. 511-1-3).",
      "This guide explains who can apply, the sworn application, the documents Georgia requires and how old they must be, and what happens if the evidence is not enough. It is different from correcting or amending a birth certificate that already exists. The Department of Public Health’s forms and the state rules are the source of truth and can change.",
    ],
    quickFacts: [
      {
        label: "For",
        value: "A person born in Georgia whose birth is not recorded",
      },
      {
        label: "Filed with",
        value: "Georgia Department of Public Health, State Office of Vital Records",
      },
      {
        label: "Who can apply",
        value: "The person named, a parent, a legal guardian, or their legal representative",
      },
      {
        label: "Application",
        value: "Signed and sworn before an officer who can administer oaths",
      },
      {
        label: "Evidence",
        value: "At least 2 documents, or 3 if filed 7 or more years after birth",
      },
      { label: "Not accepted", value: "Affidavits of personal knowledge and Bible records" },
    ],
    sections: [
      {
        id: "when-needed",
        heading: "When you need a delayed certificate of birth",
        paragraphs: [
          "Start by confirming that Georgia has no birth record. The state registrar issues a delayed certificate only after certifying that no prior certificate is on file, and a delayed certificate is void if an original record is later found.",
          "If a record exists but has wrong or missing information, you need a correction or amendment instead. Georgia handles those through separate forms and rules.",
        ],
        links: [
          { label: "Georgia birth certificate guide", href: "/guides/georgia/birth-certificate" },
          {
            label: "How to correct or amend a birth certificate",
            href: "/guides/birth-certificate-correction",
          },
        ],
      },
      {
        id: "who-can-apply",
        heading: "Who can apply and how the application is signed",
        paragraphs: [
          "The person whose birth is being registered, a parent, a legal guardian, or the legal representative of any of them may apply. The application must be signed and sworn before an officer authorized to administer oaths, such as a notary public. If the person named is 18 or older and competent, that person signs the application.",
          "The application must establish at least the full name at birth, the date and place of birth, the mother’s full maiden name, and the father’s full name, subject to the state’s rules on parents’ marital status.",
        ],
      },
      {
        id: "evidence",
        heading: "Documents Georgia requires",
        paragraphs: [
          "The application must be supported by independent documents, either originals or certified copies. Georgia’s rules give census, hospital, church and school records as examples. At least one document must establish parentage.",
        ],
        bullets: [
          "Filed within 7 years of the birth: at least 2 documents.",
          "Filed 7 or more years after the birth: at least 3 documents.",
          "Under age 7: the documents must have been established within the first 3 years of life and at least 1 year before the application.",
          "Age 7 or older: the documents must be at least 10 years old, or have been established within 3 years of the birth.",
          "Not accepted: affidavits of personal knowledge and Bible records.",
        ],
        note: "Your original documents are returned after review. The rules above are the minimum; the State Office of Vital Records may ask for more.",
      },
      {
        id: "out-of-institution",
        heading: "Births outside a hospital",
        paragraphs: [
          "Georgia has a separate process for registering an out-of-institution birth, such as a home birth. Under the state rules, if an out-of-institution birth cannot be verified, it may be registered only by court order.",
        ],
        links: [
          {
            label: "Georgia DPH: birth record forms",
            href: "https://dph.georgia.gov/ways-request-vital-record/birth",
          },
        ],
      },
      {
        id: "after-you-apply",
        heading: "What happens after you apply",
        paragraphs: [
          "If the evidence meets the rules and no prior record is found, the delayed certificate is registered. An application that is still incomplete one year after it was filed may be dismissed.",
          "If the State Registrar finds the evidence is not enough, you receive written notice and an explanation of your right to a judicial appeal under Georgia law (O.C.G.A. 31-10-12).",
        ],
        note: "Fees and processing times are set by the Department of Public Health and can change. Check its birth record page for the current forms before you apply.",
        links: [
          {
            label: "Georgia DPH: birth records and forms",
            href: "https://dph.georgia.gov/ways-request-vital-record/birth",
          },
        ],
      },
      {
        id: "usvc-help",
        heading: "How USVC can help",
        paragraphs: [
          "USVC is an independent application assistance service, not a government agency. A delayed certificate of birth is filed directly with the Georgia Department of Public Health. Once a Georgia birth is on record, we can help you order certified copies, review your information before filing and give you a way to track the request. Our service fee is shown on the order form before you pay; agency and shipping charges are separate.",
        ],
        links: [{ label: "Start a Georgia request", href: "/state/georgia" }],
      },
    ],
    faqs: [
      {
        question: "What is a delayed certificate of birth in Georgia?",
        answer:
          "A birth certificate created for a person born in Georgia whose birth was never recorded. It is filed with the Department of Public Health, State Office of Vital Records.",
      },
      {
        question: "Who can apply for a Georgia delayed birth certificate?",
        answer:
          "The person whose birth is being registered, a parent, a legal guardian, or the legal representative of any of them. If the person named is 18 or older and competent, that person signs.",
      },
      {
        question: "How many documents do I need?",
        answer:
          "At least 2 if you file within 7 years of the birth, and at least 3 if you file 7 or more years after it. At least one must establish parentage.",
      },
      {
        question: "What documents does Georgia accept as evidence?",
        answer:
          "Independent originals or certified copies, such as census, hospital, church or school records, that meet the age rules. Affidavits of personal knowledge and Bible records are not accepted.",
      },
      {
        question: "How old do the documents have to be?",
        answer:
          "For a person 7 or older, at least 10 years old or created within 3 years of birth. For a child under 7, created within the first 3 years of life and at least 1 year before the application.",
      },
      {
        question: "Does the application need to be notarized?",
        answer:
          "It must be signed and sworn before an officer authorized to administer oaths, such as a notary public.",
      },
      {
        question: "What if Georgia rejects my evidence?",
        answer:
          "You receive written notice and an explanation of your right to a judicial appeal under O.C.G.A. 31-10-12.",
      },
      {
        question: "Is a delayed birth certificate the same as an amendment?",
        answer:
          "No. A delayed certificate creates a record that never existed. An amendment changes a record that is already on file, and Georgia uses separate forms for it.",
      },
      {
        question: "Can USVC file a Georgia delayed birth certificate for me?",
        answer:
          "No. It is filed directly with the Georgia Department of Public Health. Once the birth is on record, USVC can help you order certified copies.",
      },
    ],
    sources: [
      {
        label: "Georgia Rules: Vital Records, Chapter 511-1-3",
        href: "https://rules.sos.ga.gov/gac/511-1-3",
      },
      {
        label: "Georgia DPH: birth records",
        href: "https://dph.georgia.gov/ways-request-vital-record/birth",
      },
    ],
    sourceChecked: "12/04/2026",
    related: [
      { label: "Georgia birth certificate guide", href: "/guides/georgia/birth-certificate" },
      {
        label: "How to correct or amend a birth certificate",
        href: "/guides/birth-certificate-correction",
      },
      {
        label: "How to replace a lost birth certificate",
        href: "/guides/replace-birth-certificate",
      },
    ],
  },
};

export const TOPIC_GUIDE_SLUGS = Object.keys(TOPIC_GUIDES);
