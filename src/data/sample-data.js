// Sample data for every screen. There's no database: each page imports what it needs from here
// (or from intake-steps.js / checklist-items.js, which describe the intake questions and the
// documents each visa type needs) and passes it to its components as props.
import { checklistFor } from "./checklist-items";
import { INTAKE_STEPS } from "./intake-steps";

const INTAKE_STEP_IDS = INTAKE_STEPS.map((step) => step.id);

// ---- The signed-in people ---------------------------------------------------

export const client = {
    id: "maya",
    full_name: "Maya Chen",
    email: "maya.chen@example.com",
    phone: "6045550142",
    country: "Taiwan",
    city: "Taichung",
    avatar_url: null,
    visa_type: "study_permit",
    due_date: "January 15, 2027",
    application_ref: "FO-2026-014",
    member_since: "October 30, 2026",
};

export const staffMember = {
    id: "jordan",
    full_name: "Jordan Lee",
    email: "jordan.lee@example.com",
    phone: "6045550100",
    country: "Canada",
    city: "Vancouver",
    avatar_url: null,
    job_title: "Case manager",
};

// ---- Client intake ------------------------------------------------------------

// Steps Maya has finished (step ids from data/intake-steps.js)
export const completedSteps = [
    "legal-identity",
    "birth-physical",
    "contact",
    "status-citizenship",
    "passport",
    "marital-status",
    "previous-relationships",
    "current-address",
    "previous-addresses",
];

// Her saved answers, by step id → field name
export const intakeAnswers = {
    "legal-identity": {
        lastName: "Chen",
        firstName: "Maya",
        middleName: "",
        otherNames: "",
        citizenship: "Taiwan",
    },
    "birth-physical": {
        dateOfBirth: "2004-03-12",
        placeOfBirth: "Taichung",
        sex: "Female",
        eyeColour: "Brown",
        height: "162 cm",
    },
    contact: {
        email: "maya.chen@example.com",
        cellphone: "6045550142",
        landline: "",
        occupation: "Student",
        nationality: "Taiwan",
    },
    "status-citizenship": {
        livingOutsideNationality: "no",
        countryOfResidence: "Taiwan",
        immigrationStatus: "",
        statusExpiry: "",
        otherCitizenships: "",
    },
    passport: {
        passportNumber: "312345678",
        countryOfIssue: "Taiwan",
        placeOfIssue: "Taipei",
        issueDate: "2022-05-04",
        expiryDate: "2032-05-03",
    },
    "marital-status": { maritalStatus: "Single" },
    "previous-relationships": { hadPreviousRelationship: "no" },
    "current-address": {
        street: "88 Wenxin Road, Apt 12",
        city: "Taichung",
        province: "Taichung City",
        country: "Taiwan",
        postalCode: "407",
    },
    "previous-addresses": { hadOtherAddress: "no" },
};

export const intakeSavedLabel = "Last saved 2 hours ago";

// ---- Client document checklist -------------------------------------------------

// What has happened to each of Maya's documents (ids from data/checklist-items.js).
// Documents not listed here haven't been uploaded yet.
export const uploads = {
    passport: {
        status: "approved",
        fileName: "passport-scan.pdf",
        fileSize: "1.2 MB",
    },
    "digital-photo": {
        status: "changes_required",
        fileName: "photo.pdf",
        fileSize: "380 KB",
        staffComment:
            "The background isn't plain white and there's a shadow on the left. Please upload a new photo.",
    },
    "identity-documents": {
        status: "approved",
        fileName: "national-id.pdf",
        fileSize: "640 KB",
    },
    "proof-of-funds": {
        status: "under_review",
        fileName: "bank-statements-jul-oct.pdf",
        fileSize: "2.4 MB",
    },
    "letter-of-acceptance": {
        status: "submitted",
        fileName: "ubc-acceptance-letter.pdf",
        fileSize: "510 KB",
    },
    transcripts: {
        status: "approved",
        fileName: "high-school-transcripts.pdf",
        fileSize: "1.8 MB",
    },
};

// Maya's checklist: the documents her visa type needs, each with its status and upload (if any).
// Not uploaded yet: "required", or "optional" for "If applicable" documents.
export function getChecklist() {
    return checklistFor(client.visa_type).map((item) => ({
        ...item,
        status: item.optional ? "optional" : "required",
        ...uploads[item.id],
    }));
}

// ---- Updates & Memo (client) -----------------------------------------------------

// Newest first. A memo is a conversation; an update is a one-way note from FlowOui.
export const clientFeed = [
    {
        kind: "memo",
        id: "photo",
        subject: "Your digital photo",
        related: {
            label: "Document · Digital photo",
            href: "/client/checklist/digital-photo",
        },
        time: "2h ago",
        unread: true,
        yourTurn: true,
        messages: [
            {
                from: "staff",
                author: "Jordan Lee",
                body: "Hi Maya, the background of your photo isn't plain white. Could you take a new one against a white wall?",
            },
        ],
    },
    {
        kind: "update",
        id: "funds-review",
        title: "Proof of funds is in review",
        detail: "Your case team is checking your bank statements.",
        href: "/client/checklist/proof-of-funds",
        time: "Yesterday",
        unread: true,
    },
    {
        kind: "memo",
        id: "bank-letter",
        subject: "Question about my bank letter",
        related: {
            label: "Document · Proof of funds",
            href: "/client/checklist/proof-of-funds",
        },
        time: "Nov 20",
        unread: false,
        yourTurn: false,
        messages: [
            {
                from: "client",
                author: "Maya Chen",
                body: "My parents are paying my tuition. Do I need a letter from them too?",
            },
            {
                from: "staff",
                author: "Jordan Lee",
                body: "Yes please: a short signed letter saying they'll support you, plus their bank statements.",
            },
            {
                from: "client",
                author: "Maya Chen",
                body: "Thanks! I'll upload both this week.",
            },
        ],
    },
    {
        kind: "update",
        id: "passport-approved",
        title: "Passport approved",
        detail: "Your case team reviewed and accepted your passport.",
        href: "/client/checklist/passport",
        time: "Nov 12",
        unread: false,
    },
    {
        kind: "memo",
        id: "welcome",
        subject: "Welcome to FlowOui",
        related: { label: "My Intake", href: "/client/intake" },
        time: "Oct 30",
        unread: false,
        yourTurn: false,
        messages: [
            {
                from: "robot",
                author: "FlowOui",
                body: "Welcome, Maya! Start with your intake so your case team can review your information.",
            },
        ],
    },
];

// ---- Staff side -----------------------------------------------------------------

// The status shown for each client (StatusPill tone in brackets)
export const CLIENT_STAGES = {
    invited: { label: "Invited", tone: "muted" },
    not_started: { label: "Not started", tone: "neutral" },
    in_progress: { label: "Intake in progress", tone: "info" },
    awaiting_review: { label: "Awaiting review", tone: "info" },
    changes_requested: { label: "Changes requested", tone: "warning" },
    reviewed: { label: "Intake reviewed", tone: "neutral" },
    rcic_review: { label: "RCIC review", tone: "outline" },
    ready_for_packaging: { label: "Ready for packaging", tone: "success" },
};

export const clients = [
    {
        id: "maya",
        full_name: "Maya Chen",
        email: "maya.chen@example.com",
        phone: "6045550142",
        country: "Taiwan",
        city: "Taichung",
        avatar_url: null,
        application_ref: "FO-2026-014",
        visa_type: "study_permit",
        due_date: "January 15, 2027",
        intakePercent: 36,
        documentsUploaded: 6,
        documentsTotal: 8,
        stage: CLIENT_STAGES.changes_requested,
        lastActivity: "Last saved Nov 26.",
    },
    {
        id: "omar",
        full_name: "Omar Haddad",
        email: "omar.haddad@example.com",
        phone: "7785550177",
        country: "Jordan",
        city: "Amman",
        avatar_url: null,
        application_ref: "FO-2026-011",
        visa_type: "work_permit",
        due_date: "December 20, 2026",
        intakePercent: 100,
        documentsUploaded: 5,
        documentsTotal: 6,
        stage: CLIENT_STAGES.awaiting_review,
        lastActivity: "Intake submitted Nov 18.",
    },
    {
        id: "sofia",
        full_name: "Sofia Rossi",
        email: "sofia.rossi@example.com",
        phone: "2365550109",
        country: "Italy",
        city: "Milan",
        avatar_url: null,
        application_ref: "FO-2026-008",
        visa_type: "visitor_visa",
        due_date: "November 30, 2026",
        intakePercent: 100,
        documentsUploaded: 5,
        documentsTotal: 5,
        stage: CLIENT_STAGES.ready_for_packaging,
        lastActivity: "Intake submitted Oct 21.",
    },
    {
        id: "liam",
        full_name: "Liam O'Connor",
        email: "liam.oconnor@example.com",
        phone: "6045550163",
        country: "Ireland",
        city: "Cork",
        avatar_url: null,
        application_ref: "FO-2026-016",
        visa_type: null,
        due_date: null,
        intakePercent: 100,
        documentsUploaded: 0,
        documentsTotal: 8,
        stage: CLIENT_STAGES.awaiting_review,
        lastActivity: "Intake submitted Nov 25.",
    },
    {
        id: "aiko",
        full_name: "Aiko Tanaka",
        email: "aiko.tanaka@example.com",
        phone: "",
        country: "Japan",
        city: "Osaka",
        avatar_url: null,
        application_ref: "FO-2026-017",
        visa_type: "study_permit",
        due_date: "March 1, 2027",
        intakePercent: 0,
        documentsUploaded: 0,
        documentsTotal: 8,
        stage: CLIENT_STAGES.not_started,
        lastActivity: "Hasn't started the intake yet.",
    },
];

// Everything waiting for staff (Review queue and the staff overview)
export const reviewQueue = [
    {
        id: "omar-job-offer",
        clientId: "omar",
        kind: "document",
        title: "Job offer letter",
        subtitle: "Document · v1",
        received: "1 day ago",
        assignedTo: "Jordan Lee",
        status: { label: "Awaiting review", tone: "outline" },
        fileName: "job-offer-northwind.pdf",
        checks: [
            "Signed by the employer, on company letterhead",
            "Job title, wage, hours and start date",
            "The LMIA number, or the exemption code",
        ],
    },
    {
        id: "liam-intake",
        clientId: "liam",
        kind: "intake",
        title: "Client intake",
        subtitle: "Intake · 8 sections",
        received: "2 days ago",
        assignedTo: "Jordan Lee",
        status: { label: "Awaiting review", tone: "outline" },
    },
    {
        id: "maya-funds",
        clientId: "maya",
        kind: "document",
        title: "Proof of funds",
        subtitle: "Document · v1",
        received: "1 week ago",
        assignedTo: "Jordan Lee",
        status: { label: "In review", tone: "info" },
        fileName: "bank-statements-jul-oct.pdf",
        checks: [
            "Statements from the last 4 months",
            "In the client's or a sponsor's name",
            "Enough for first-year tuition plus living costs",
        ],
    },
];

// Clients the case team is waiting on (staff overview)
export const waitingOnClients = [
    {
        id: "maya-photo",
        clientName: "Maya Chen",
        title: "Digital photo",
        requested: "Requested 2 hours ago",
        href: "/staff/clients/maya",
    },
];

// Client memos waiting for a staff reply (staff overview)
export const memosAwaitingReply = [
    {
        id: "omar-start-date",
        clientId: "omar",
        clientName: "Omar Haddad",
        subject: "Can my start date move?",
        day: "Nov 26",
    },
];

export const invitations = [
    {
        id: 1,
        full_name: "Aiko Tanaka",
        email: "aiko.tanaka@example.com",
        visa_type: "study_permit",
        sent: "Nov 25, 2026",
        status: { label: "Pending", tone: "info" },
    },
    {
        id: 2,
        full_name: "Priya Nair",
        email: "priya.nair@example.com",
        visa_type: "work_permit",
        sent: "Oct 28, 2026",
        status: { label: "Expired", tone: "muted" },
    },
    {
        id: 3,
        full_name: "Liam O'Connor",
        email: "liam.oconnor@example.com",
        visa_type: "express_entry",
        sent: "Nov 10, 2026",
        status: { label: "Accepted", tone: "success" },
    },
];

// Staff Updates & Memo: conversations with clients and what they've been doing
export const staffFeed = [
    {
        kind: "memo",
        id: "omar-start-date",
        client: "Omar Haddad",
        subject: "Can my start date move?",
        related: { label: "General question" },
        time: "3h ago",
        unread: true,
        yourTurn: true,
        messages: [
            {
                from: "client",
                author: "Omar Haddad",
                body: "My employer asked if I could start two weeks later. Does that change anything?",
            },
        ],
    },
    {
        kind: "update",
        id: "omar-upload",
        title: "Omar Haddad uploaded a job offer letter",
        detail: "Ready for review in the review queue.",
        href: "/staff/review/document/omar-job-offer",
        time: "1 day ago",
        unread: true,
    },
    {
        kind: "update",
        id: "liam-intake",
        title: "Liam O'Connor submitted his intake",
        detail: "All 8 sections are filled in.",
        href: "/staff/review/intake/liam",
        time: "2 days ago",
        unread: false,
    },
    {
        kind: "memo",
        id: "maya-photo",
        client: "Maya Chen",
        subject: "Your digital photo",
        related: { label: "Document · Digital photo" },
        time: "2h ago",
        unread: false,
        yourTurn: false,
        messages: [
            {
                from: "staff",
                author: "Jordan Lee",
                body: "Hi Maya, the background of your photo isn't plain white. Could you take a new one against a white wall?",
            },
        ],
    },
];

// Liam's submitted intake (staff intake review). Steps not listed here show "—".
export const liamAnswers = {
    "legal-identity": {
        lastName: "O'Connor",
        firstName: "Liam",
        middleName: "Patrick",
        otherNames: "",
        citizenship: "Ireland",
    },
    "birth-physical": {
        dateOfBirth: "1993-07-22",
        placeOfBirth: "Cork",
        sex: "Male",
        eyeColour: "Blue",
        height: "180 cm",
    },
    contact: {
        email: "liam.oconnor@example.com",
        cellphone: "6045550163",
        landline: "",
        occupation: "Software developer",
        nationality: "Ireland",
    },
    "marital-status": { maritalStatus: "Married" },
    "current-address": {
        street: "14 Grand Parade",
        city: "Cork",
        province: "County Cork",
        country: "Ireland",
        postalCode: "T12 XY45",
    },
};

// What each staff-side client has on file: their checklist and intake answers
export function getClientFile(clientId) {
    const person = clients.find((c) => c.id === clientId);
    if (clientId === "maya") {
        return {
            documents: getChecklist(),
            answers: intakeAnswers,
            done: completedSteps,
        };
    }
    // Other clients: their visa type's documents, the first few uploaded
    const allDone = person.stage.label === "Ready for packaging";
    const documents = checklistFor(person.visa_type ?? "study_permit").map(
        (item, index) => ({
            ...item,
            status:
                index < person.documentsUploaded
                    ? allDone
                        ? "approved"
                        : "submitted"
                    : "required",
            fileName:
                index < person.documentsUploaded ? `${item.id}.pdf` : undefined,
        }),
    );
    const finished = person.intakePercent === 100;
    return {
        documents,
        answers: clientId === "liam" ? liamAnswers : {},
        done: finished ? INTAKE_STEP_IDS : [],
    };
}
