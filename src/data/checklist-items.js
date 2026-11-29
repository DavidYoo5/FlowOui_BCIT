// The documents a client must upload, and which ones each visa type needs.
// optional: true marks an "If applicable" document: the client uploads it only if it applies.

const DOCUMENTS = {
    passport: {
        label: "Passport",
        whyNeeded:
            "IRCC needs a valid passport to confirm your identity and nationality.",
        hint: "Upload a clear copy of your valid passport.",
        provideIntro: "A clear colour scan of your valid passport, including:",
        provideItems: [
            "The identity (photo) page",
            "Every page with stamps, visas or markings",
        ],
    },
    "digital-photo": {
        label: "Digital Photo",
        whyNeeded: "IRCC uses a recent photo to identify you.",
        hint: "Upload a recent passport-style photo.",
        provideIntro: "A recent photo that meets IRCC's photo specifications:",
        provideItems: [
            "Taken in the last 6 months, plain light background",
            "Your full face, neutral expression, no glasses",
        ],
    },
    "identity-documents": {
        label: "Identity & Civil Status Documents",
        whyNeeded: "Confirms who you are and your family situation.",
        hint: "Upload your birth certificate and any civil status documents.",
        provideIntro: "Official documents such as:",
        provideItems: [
            "Your birth certificate or national ID card",
            "Marriage certificate or divorce decree, if applicable",
        ],
    },
    "proof-of-funds": {
        label: "Proof of Financial Support",
        whyNeeded:
            "IRCC requires evidence you can support yourself during your stay.",
        hint: "Upload documents that show the funds available for your application.",
        provideIntro: "Documents showing you have enough money, such as:",
        provideItems: [
            "Bank statements for the last 4–6 months",
            "Pay slips or tax returns",
            "A sponsor's financial records, if someone supports you",
        ],
    },
    "police-certificate": {
        label: "Police Clearance Certificates",
        whyNeeded:
            "IRCC checks your criminal record in the countries you've lived in.",
        hint: "Upload a police certificate for each country where you lived 6+ months in a row since age 18.",
        provideIntro: "Official police certificates:",
        provideItems: [
            "One from each country where you lived 6 months or more in a row since turning 18",
            "A certified translation if it isn't in English or French",
        ],
        optional: true,
    },
    "medical-exam": {
        label: "Medical Exam Confirmation",
        whyNeeded:
            "Some applications need a medical exam by an IRCC panel physician.",
        hint: "Upload the confirmation from your panel physician, if you had an exam.",
        provideIntro: "From your IRCC panel physician:",
        provideItems: [
            "The medical exam confirmation (IMM 1017B) or info sheet",
        ],
        optional: true,
    },
    "letter-of-acceptance": {
        label: "Letter of Acceptance",
        whyNeeded:
            "Proves you're enrolled at a designated learning institution (DLI).",
        hint: "Upload the letter of acceptance from your school.",
        provideIntro:
            "An official letter from your designated learning institution:",
        provideItems: [
            "Your letter of acceptance",
            "An updated letter, if your program dates changed",
        ],
    },
    "tuition-payment": {
        label: "Proof of Tuition & Living Funds",
        whyNeeded: "IRCC checks you can pay tuition plus living expenses.",
        hint: "Upload proof of tuition paid and funds for living costs.",
        provideIntro: "Documents such as:",
        provideItems: [
            "Tuition payment receipts",
            "A Guaranteed Investment Certificate (GIC)",
            "Scholarship letters",
        ],
    },
    "statement-of-purpose": {
        label: "Statement of Purpose",
        whyNeeded:
            "Explains your study plan and intent to IRCC in your own words.",
        hint: "Upload your statement explaining your study plans.",
        provideIntro: "A short letter in your own words, covering:",
        provideItems: [
            "Why you chose this program and school",
            "How it fits your career goals",
            "Your plans after you finish your studies",
        ],
    },
    transcripts: {
        label: "Academic Transcripts",
        whyNeeded: "Shows your education so far.",
        hint: "Upload your diplomas, degrees and transcripts.",
        provideIntro: "From your previous schools:",
        provideItems: ["Diplomas or degrees", "Transcripts or mark sheets"],
    },
    "pal-tal": {
        label: "Provincial or Territorial Attestation Letter",
        whyNeeded:
            "Most post-secondary students need a PAL or TAL from the province.",
        hint: "Upload your PAL/TAL from your school or province, if you need one.",
        provideIntro: "Your attestation letter:",
        provideItems: ["The PAL or TAL issued for your program"],
        optional: true,
    },
    caq: {
        label: "Quebec Acceptance Certificate (CAQ)",
        whyNeeded: "Required if you'll study in Quebec.",
        hint: "Upload your CAQ, if you'll study in Quebec.",
        provideIntro: "From the Quebec government:",
        provideItems: ["Your Certificat d'acceptation du Québec"],
        optional: true,
    },
    "job-offer": {
        label: "Job Offer & Employment Contract",
        whyNeeded: "Shows the job you'll do in Canada.",
        hint: "Upload your job offer or signed contract.",
        provideIntro: "From your employer, showing:",
        provideItems: [
            "Job duties and location",
            "Salary and hours",
            "Start date and duration",
        ],
    },
    resume: {
        label: "Resume / CV",
        whyNeeded: "Shows your experience and skills for the job.",
        hint: "Upload your current resume.",
        provideIntro: "Your resume, with:",
        provideItems: ["Every job, with dates", "Education and training"],
    },
    "work-reference-letters": {
        label: "Work Reference Letters",
        whyNeeded: "Proves the work experience you've listed.",
        hint: "Upload reference letters from your employers.",
        provideIntro: "Signed letters on company letterhead with:",
        provideItems: [
            "Your exact job title and main duties",
            "Dates, hours per week and salary",
        ],
    },
    lmia: {
        label: "LMIA or Offer of Employment Number",
        whyNeeded:
            "Most employer-specific work permits need an LMIA or an LMIA-exempt offer number.",
        hint: "Upload the positive LMIA or your offer of employment number.",
        provideIntro: "From your employer:",
        provideItems: [
            "A copy of the positive Labour Market Impact Assessment",
            "Or the offer of employment number from the employer portal",
        ],
        optional: true,
    },
    qualifications: {
        label: "Professional Certificates",
        whyNeeded: "Proves you're qualified for the job.",
        hint: "Upload trade certificates, licences or degrees, if the job needs them.",
        provideIntro: "Documents such as:",
        provideItems: ["Trade certificates or licences", "University degrees"],
        optional: true,
    },
    "travel-itinerary": {
        label: "Travel Itinerary",
        whyNeeded: "Shows the purpose and length of your visit.",
        hint: "Upload your travel plans for the visit.",
        provideIntro: "Your travel plans, such as:",
        provideItems: [
            "A day-by-day itinerary",
            "Round-trip flight reservations",
            "Hotel bookings",
        ],
    },
    "home-ties": {
        label: "Proof of Ties to Your Home Country",
        whyNeeded: "Shows IRCC you'll return home at the end of your visit.",
        hint: "Upload documents showing your job, property or family at home.",
        provideIntro: "Documents such as:",
        provideItems: [
            "An employment letter with your approved leave dates",
            "Property deeds or a business registration",
            "Proof of family commitments or studies at home",
        ],
    },
    "invitation-letter": {
        label: "Letter of Invitation",
        whyNeeded: "Shows who you're visiting and that they'll host you.",
        hint: "Upload the letter from the person you're visiting.",
        provideIntro: "From your host in Canada:",
        provideItems: [
            "A signed letter with the details of your stay",
            "A copy of their status in Canada (passport, PR card or permit)",
        ],
        optional: true,
    },
};

// Document ids for each visa type, in the order the checklist shows them
const CHECKLISTS = {
    study_permit: [
        "passport",
        "digital-photo",
        "identity-documents",
        "proof-of-funds",
        "police-certificate",
        "medical-exam",
        "letter-of-acceptance",
        "tuition-payment",
        "statement-of-purpose",
        "transcripts",
        "pal-tal",
        "caq",
    ],
    work_permit: [
        "passport",
        "digital-photo",
        "identity-documents",
        "proof-of-funds",
        "police-certificate",
        "medical-exam",
        "job-offer",
        "resume",
        "work-reference-letters",
        "lmia",
        "qualifications",
    ],
    visitor_visa: [
        "passport",
        "digital-photo",
        "identity-documents",
        "proof-of-funds",
        "police-certificate",
        "medical-exam",
        "travel-itinerary",
        "home-ties",
        "invitation-letter",
    ],
};

// The checklist for one visa type: each document with its id added.
// Clients without a visa type yet get the study permit list.
export function checklistFor(visaType) {
    const ids = CHECKLISTS[visaType] ?? CHECKLISTS.study_permit;
    return ids.map((id) => ({ id, ...DOCUMENTS[id] }));
}
