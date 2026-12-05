"use client";

import { Cursor } from "@/components/kit/Cursor";
import { Amt, Bar, Body, Cell, Facts, Files, Filters, Head, Hop, KBtn, Label, Lines, Main, Me, Pad, Panel, Paper, Plan, Route, Row, Rule, Side, SideItem, SideLabel, Stat, Stats, Status, Table, Toast, Tray, Win } from "@/components/kit/Kit";
import { Bubble, Chat, Day, Dialog, DialogLabel, DialogRow, Explorer, Flag, Mail, Sheet, type FileRow, type MailItem } from "@/components/kit/Os";
import { useTyped, type Play, type Step } from "@/lib/scene";

/**
 * Home, section 3. Four problems, each with its solution beside it. One clock runs a pair:
 * the problem plays in everyday desktop tools, "hand" passes to the business system, "hold" leaves both in view.
 * People are roles, never names, and the company is "Your business".
 */
type Side = { title: string; line: string; /** the outcome, always readable above the screen */ result: string };
export type Pair = {
  tab: string;
  problem: Side;
  solution: Side;
  steps: readonly Step[];
  label: { problem: string; solution: string };
  Problem: (p: { scene: Play }) => React.ReactNode;
  Solution: (p: { scene: Play }) => React.ReactNode;
};

const Spot = ({ x = 330, y = 470 }: { x?: number; y?: number }) => <span data-cur="rest" style={{ position: "absolute", left: x, top: y }} />;

/** The business system: the same navigation, toolbar and signed-in role around every record. */
function System({ nav, trail, query, me, scene, cursor, toast, children }: {
  nav: "Requests" | "Payments" | "Documents";
  trail: string;
  query?: string;
  me: [role: string, mark: string];
  scene: Play;
  cursor: { to: string; press?: boolean; hidden?: boolean };
  toast?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Win side={150} flush>
      <Side org="Your business">
        <SideItem icon="inbox" label="Requests" count={6} active={nav === "Requests"} />
        <SideItem icon="card" label="Payments" active={nav === "Payments"} />
        <SideItem icon="file" label="Documents" active={nav === "Documents"} />
        <SideItem icon="building" label="Vendors" />
        <SideItem icon="users" label="Customers" />
        <SideLabel>Management</SideLabel>
        <SideItem icon="chart" label="This week" />
        <SideItem icon="clock" label="Reminders" count={2} />
        <SideItem icon="lock" label="Access" />
        <Me role={me[0]} note="Signed in" mark={me[1]} />
      </Side>
      <Main>
        <Bar trail={[nav, trail]} query={query} cur="search" end={<Tray count={3} me={me[1]} />} />
        {children}
        {toast}
      </Main>
      <Spot />
      <Cursor to={cursor.to} press={cursor.press} hidden={scene.still || cursor.hidden} />
    </Win>
  );
}

/* ---------- 1 · Approvals ---------- */

const approvalSteps: readonly Step[] = [
  { id: "email", ms: 1300 },
  { id: "chat", ms: 1500 },
  { id: "call", ms: 1300 },
  { id: "ask", ms: 1500 },
  { id: "reply", ms: 1600 },
  { id: "stuck", ms: 1500 },
  { id: "hand", ms: 900 },
  { id: "press", ms: 350 },
  { id: "sent", ms: 1100 },
  { id: "head", ms: 1400 },
  { id: "remind", ms: 1700 },
  { id: "done", ms: 1300 },
  { id: "hold", ms: 2800 },
];

const sentMail: MailItem[] = [
  { from: "Operations", subject: "Stock report, week 48", text: "The report for this week is attached.", time: "Mon" },
  { from: "Vendor VND-104", subject: "Return of rejected material", text: "Four pieces are ready for collection.", time: "Mon" },
  { from: "Accounts", subject: "Safety gloves, revised quantity", text: "Please change the quantity to 200.", time: "Sat" },
  { from: "Security", subject: "Gate pass for Friday", text: "One vehicle, arriving at 11 am.", time: "Fri" },
  { from: "Vendor VND-097", subject: "Cable tray, delivery date", text: "Please confirm the delivery date.", time: "Fri" },
];

function ApprovalProblem({ scene: { at } }: { scene: Play }) {
  const day = at("stuck") ? 5 : at("ask") ? 4 : at("call") ? 3 : at("chat") ? 2 : 1;
  return (
    <Mail
      folder="Sent items"
      items={[{ from: "Department head", subject: "Approval needed: copper busbar", text: "Please approve the purchase below.", time: "Mon", on: true, bad: true }, ...sentMail]}
      open={{
        subject: "Approval needed: copper busbar",
        from: "Stores",
        to: "Department head",
        time: "Mon 10:05",
        flag: <Flag>{at("stuck") ? "Day 5 · Not ordered" : `Day ${day} · No reply`}</Flag>,
        body: ["Please approve the copper busbar for order 318. The amount is ₹4,86,300 and it is needed by Friday.", "The vendor quotation is attached."],
        file: "Quotation VND-118.pdf",
      }}
    >
      <Chat open={at("chat")} name="Purchase" members="Accounts, Department head, Stores" at={[14, 14, 312, 318]}>
        <Day show={at("chat")}>Tuesday</Day>
        <Bubble show={at("chat")} mine read time="11:02">
          The busbar request is in your email. Can it be approved?
        </Bubble>
        <Bubble show={at("call")} mine call time="Wed 4:40 pm">
          Voice call · 2 min
        </Bubble>
        <Bubble show={at("ask")} from="Accounts" time="Thu 10:15">
          Is there an approval for this order?
        </Bubble>
        <Bubble show={at("reply")} mine read time="Thu 10:21">
          Agreed on the call, and again in person.
        </Bubble>
        <Bubble show={at("stuck")} from="Accounts" time="Fri 9:30">
          We need it in writing before we can order.
        </Bubble>
      </Chat>
    </Mail>
  );
}

function ApprovalSolution({ scene }: { scene: Play }) {
  const { at, is } = scene;
  const sent = at("sent");
  const head = at("head");
  const done = at("done");
  return (
    <System
      scene={scene}
      nav="Requests"
      trail="PR-2417"
      me={["Stores", "ST"]}
      cursor={{ to: at("hand") && !sent ? "submit" : "rest", press: is("press"), hidden: !at("hand") || head }}
      toast={<Toast open={is("remind")} icon="bell" title="Reminder sent" note="to Accounts" />}
    >
      <Head title="Copper busbar" state={done ? <Status kind="done">Approved</Status> : sent ? <Status kind="wait">{head ? "With Accounts" : "With Department head"}</Status> : <Status>Draft</Status>}>
        <KBtn primary={!sent} hover={is("hand")} press={is("press")} cur="submit">
          {done ? "Create order" : sent ? "Submitted" : "Submit request"}
        </KBtn>
      </Head>
      <Body panel={222}>
        <Pad>
          <Facts rows={[["Vendor", "VND-118"], ["For", "Order 318"], ["Needed by", "Friday"]]} />
          <div style={{ height: 14 }} />
          <Table tight cols={["auto", "44px", "86px"]} head={["Item", "Qty", "Amount"]}>
            {[["Copper busbar", "8", "3,84,000"], ["Busbar supports", "24", "43,200"], ["Shrouds", "16", "28,800"], ["Fastener sets", "12", "30,300"]].map(([a, b, c]) => (
              <Row key={a}>
                <Cell title={a} />
                <td>{b}</td>
                <Amt>{c}</Amt>
              </Row>
            ))}
            <Row sum>
              <td>Total</td>
              <td />
              <Amt>₹4,86,300</Amt>
            </Row>
          </Table>
          <Label>Attached</Label>
          <Files names={["Quotation.pdf", "Drawing.pdf"]} />
        </Pad>
        <Panel open title="Approval">
          <Route>
            <Hop state={sent ? "done" : "next"} title="Stores" note={sent ? "Raised · Mon 10:05" : "Ready to submit"} />
            <Hop state={head ? "done" : sent ? "now" : "next"} title="Department head" note={head ? "Approved · Mon 12:40" : sent ? "Notified" : "First approval"} />
            <Hop state={done ? "done" : head ? "now" : "next"} title="Accounts" note={done ? "Approved · Tue 9:20" : at("remind") ? "Reminded · Tue 9:00" : head ? "Notified" : "Second approval"} />
            <Hop state="skip" title="Owner" note="Only above ₹5,00,000" />
          </Route>
          <Rule />
          <Lines rows={[{ label: "Reminder", state: "Automatic" }, { label: "Time taken", state: done ? <Status kind="done">1 day</Status> : "–" }]} />
        </Panel>
      </Body>
    </System>
  );
}

/* ---------- 2 · Approval record ---------- */

const recordSteps: readonly Step[] = [
  { id: "ask", ms: 2000 },
  { id: "type", ms: 1700 },
  { id: "found", ms: 1800 },
  { id: "narrow", ms: 1500 },
  { id: "none", ms: 2000 },
  { id: "hand", ms: 900 },
  { id: "open", ms: 350 },
  { id: "h1", ms: 600 },
  { id: "h2", ms: 600 },
  { id: "h3", ms: 600 },
  { id: "h4", ms: 1500 },
  { id: "week", ms: 1500 },
  { id: "hold", ms: 2800 },
];

const audit: MailItem = { from: "Auditor", subject: "Who approved the January payment?", text: "Please share the approval for ₹2,38,500.", time: "10:30", on: true };
const inboxMail: MailItem[] = [
  { from: "Vendor VND-104", subject: "Delivery note, order 311", text: "The delivery note is attached.", time: "9:48", unread: true },
  { from: "Bank", subject: "Monthly summary", text: "Your statement for November is ready.", time: "Mon" },
  { from: "Accounts", subject: "Cash flow sheet, week 48", text: "Updated with this week’s receipts.", time: "Mon" },
  { from: "Vendor VND-121", subject: "Rate revision from January", text: "The revised rates are attached.", time: "Sat" },
  { from: "Operations", subject: "Electricity bill, November", text: "Due on the 12th.", time: "Fri" },
];
const januaryMail: MailItem[] = [
  { from: "Vendor VND-097", subject: "Invoice, January", text: "Invoice for ₹2,38,500 attached.", time: "14 Jan" },
  { from: "Bank", subject: "Payment advice, January", text: "₹2,38,500 paid to VND-097.", time: "16 Jan" },
  { from: "Stores", subject: "Fwd: invoice copy", text: "Copy for your records.", time: "19 Jan" },
  { from: "Vendor VND-097", subject: "Vendor statement, January", text: "Please confirm the balance.", time: "31 Jan" },
  { from: "Accounts", subject: "January payments sheet", text: "All payments for the month.", time: "2 Feb" },
];

function RecordProblem({ scene }: { scene: Play }) {
  const { at } = scene;
  const first = useTyped("vendor payment january", at("type"), scene.still, 55);
  const second = useTyped("approved by", at("narrow"), scene.still, 70);
  const none = at("none");
  return (
    <Mail
      folder="Inbox"
      query={at("narrow") ? second : first}
      note={none && <Flag>No mail says “approved by”</Flag>}
      items={[audit, ...(at("found") ? januaryMail : inboxMail)]}
      open={{
        subject: "Who approved the January payment?",
        from: "Auditor",
        to: "Accounts",
        time: "10:30",
        body: ["Please share who approved the payment of ₹2,38,500 to VND-097 in January, and on which date.", "We need the approval to close the audit for the quarter."],
      }}
    >
      <Chat open={none} name="Department head" members="Online" at={[14, 14, 312, 232]}>
        <Day show={none}>Today</Day>
        <Bubble show={none} mine read time="11:40">
          Who approved the January payment to VND-097?
        </Bubble>
        <Bubble show={none} time="11:52">
          It was agreed on a call. I do not remember with whom.
        </Bubble>
      </Chat>
    </Mail>
  );
}

function RecordSolution({ scene }: { scene: Play }) {
  const { at, is } = scene;
  const hop = (id: string) => (at(id) ? "done" : "next") as "done" | "next";
  const note = (id: string, text: string) => (at(id) ? text : "…");
  const open = at("open");
  return (
    <System scene={scene} nav="Payments" trail="January" me={["Accounts", "AC"]} cursor={{ to: at("hand") ? "row" : "rest", press: is("open"), hidden: !at("hand") || at("h2") }}>
      <Body panel={232}>
        <Pad>
          <Stats>
            <Stat label="Requests this week" value={42} />
            <Stat label="Approvals recorded" value={42} changed={at("week")} />
          </Stats>
          <Filters active={0} items={[["All", 38], ["Paid", 36], ["Due", 2]]} />
          <Table cols={["auto", "96px"]} head={["Payment", "Amount"]}>
            {[["VND-118", "Paid 9 Jan", "1,12,800"], ["VND-097", "Paid 16 Jan", "2,38,500"], ["VND-104", "Paid 19 Jan", "64,200"], ["VND-121", "Paid 21 Jan", "3,05,000"], ["VND-088", "Paid 23 Jan", "47,650"], ["VND-110", "Paid 28 Jan", "1,86,400"]].map(([v, d, a], i) => (
              <Row key={v} selected={i === 1 && open} hover={i === 1 && is("hand")} cur={i === 1 ? "row" : undefined}>
                <Cell title={v} sub={d} />
                <Amt>₹{a}</Amt>
              </Row>
            ))}
          </Table>
        </Pad>
        <Panel open title={open ? "PAY-0186" : "Select a payment"}>
          <Facts rows={open ? [["Vendor", "VND-097"], ["Amount", "₹2,38,500"], ["Invoice", "INV-5521"]] : [["Vendor", "–"], ["Amount", "–"], ["Invoice", "–"]]} />
          <Rule />
          <Label>Approval record</Label>
          <Route>
            <Hop state={hop("h1")} title="Raised by Stores" note={note("h1", "12 Jan, 10:05 am")} />
            <Hop state={hop("h2")} title="Approved by Department head" note={note("h2", "12 Jan, 2:10 pm")} />
            <Hop state={hop("h3")} title="Approved by Accounts" note={note("h3", "13 Jan, 11:05 am")} />
            <Hop state={hop("h4")} title="Paid" note={note("h4", "16 Jan, 4:30 pm")} />
          </Route>
        </Panel>
      </Body>
    </System>
  );
}

/* ---------- 3 · Versions ---------- */

const versionSteps: readonly Step[] = [
  { id: "look", ms: 2000 },
  { id: "one", ms: 1900 },
  { id: "two", ms: 1900 },
  { id: "differ", ms: 2200 },
  { id: "hand", ms: 1500 },
  { id: "toSend", ms: 1000 },
  { id: "press", ms: 350 },
  { id: "sent", ms: 1800 },
  { id: "hold", ms: 2800 },
];

const quoteFiles: FileRow[] = [
  { name: "Quotation_final.xlsx", kind: "sheet", date: "Mon 11:30 am", type: "Spreadsheet", size: "48 KB", cur: "f1" },
  { name: "Quotation_FINAL_new.xlsx", kind: "sheet", date: "Tue 4:05 pm", type: "Spreadsheet", size: "51 KB" },
  { name: "Quotation_final_v2.xlsx", kind: "sheet", date: "Wed 6:40 pm", type: "Spreadsheet", size: "49 KB", cur: "f2" },
  { name: "Quotation final (corrected).pdf", kind: "pdf", date: "Thu 9:12 am", type: "PDF file", size: "212 KB" },
  { name: "Cost sheet.xlsx", kind: "sheet", date: "Mon 10:20 am", type: "Spreadsheet", size: "86 KB" },
  { name: "Customer drawing.pdf", kind: "pdf", date: "Mon 9:45 am", type: "PDF file", size: "1.4 MB" },
  { name: "Delivery plan.xlsx", kind: "sheet", date: "Wed 2:15 pm", type: "Spreadsheet", size: "32 KB" },
  { name: "Site photo.jpg", kind: "pic", date: "Fri 5:02 pm", type: "Image", size: "2.8 MB" },
  { name: "Terms and conditions.docx", kind: "doc", date: "14 Oct", type: "Document", size: "28 KB" },
];

function VersionProblem({ scene }: { scene: Play }) {
  const { at } = scene;
  const open = at("two") ? "f2" : at("one") ? "f1" : "";
  return (
    <Explorer path={["Quotations", "Order 318"]} searchIn="Order 318" total={9} selected={open ? 1 : 0} files={quoteFiles.map((f, i) => ({ ...f, sel: !!f.cur && f.cur === open, bad: at("differ") && (i === 0 || i === 2) }))}>
      <Sheet open={at("one")} name="Quotation_final.xlsx" at={[248, 36, 222, 226]} bad={at("differ")} total="4,86,300" rows={[["Panel enclosure", "2,10,000"], ["Busbar set", "1,64,300"], ["Wiring", "72,000"], ["Installation", "40,000"]]} />
      <Sheet open={at("two")} name="Quotation_final_v2.xlsx" at={[14, 36, 222, 226]} bad={at("differ")} total="4,71,900" rows={[["Panel enclosure", "2,10,000"], ["Busbar set", "1,56,900"], ["Wiring", "65,000"], ["Installation", "40,000"]]} />
      <Spot x={420} y={500} />
      <Cursor to={open || "rest"} hidden={scene.still || at("differ")} />
    </Explorer>
  );
}

function VersionSolution({ scene }: { scene: Play }) {
  const { at, is } = scene;
  const on = at("hand");
  const sent = at("sent");
  return (
    <System scene={scene} nav="Documents" trail="Order 318" me={["Sales", "SA"]} cursor={{ to: at("toSend") && !sent ? "send" : "rest", press: is("press"), hidden: !on || sent }}>
      <Head title="Quotation QT-318" state={sent ? <Status kind="done">Sent to customer</Status> : <Status kind="done">Version 4, latest</Status>}>
        <KBtn primary={!sent} hover={is("toSend")} press={is("press")} cur="send">
          {sent ? "Sent" : "Send latest"}
        </KBtn>
      </Head>
      <Body panel={212}>
        <Pad>
          <Paper
            kind="Quotation"
            no="QT-318"
            facts={[["Customer", "CUS-041"], ["Date", "Thursday"], ["Order", "318"], ["Valid for", "30 days"]]}
            rows={[["Panel enclosure", "2", "2,10,000"], ["Busbar set", "8", "1,56,900"], ["Wiring", "1", "65,000"], ["Installation", "1", "40,000"]]}
            total="₹4,71,900"
            note="Delivery in four weeks from the order date."
          />
        </Pad>
        <Panel open title="Version history">
          <Route>
            <Hop state={on ? "done" : "next"} title="Version 4 · Latest" note="Sales · Thu 9:12 am" />
            <Hop state="skip" title="Version 3" note="Owner · Wed 6:40 pm" />
            <Hop state="skip" title="Version 2" note="Accounts · Tue 4:05 pm" />
            <Hop state="skip" title="Version 1" note="Sales · Mon 11:30 am" />
          </Route>
          <Rule />
          <Lines rows={[{ label: "Copies", state: "1" }, { label: "Sent", state: sent ? <Status kind="done">Version 4</Status> : "–" }]} />
        </Panel>
      </Body>
    </System>
  );
}

/* ---------- 4 · Access ---------- */

const accessSteps: readonly Step[] = [
  { id: "link", ms: 1900 },
  { id: "o1", ms: 700 },
  { id: "o2", ms: 700 },
  { id: "o3", ms: 1600 },
  { id: "type", ms: 1300 },
  { id: "many", ms: 2200 },
  { id: "hand", ms: 1300 },
  { id: "roles", ms: 1700 },
  { id: "log", ms: 1600 },
  { id: "find", ms: 1500 },
  { id: "found", ms: 1500 },
  { id: "hold", ms: 2800 },
];

const confidential: FileRow[] = [
  { name: "Price list.xlsx", kind: "sheet", date: "Mon 9:10 am", type: "Spreadsheet", size: "64 KB", sel: true },
  { name: "Salaries.xlsx", kind: "sheet", date: "1 Dec", type: "Spreadsheet", size: "38 KB" },
  { name: "Margins by product.xlsx", kind: "sheet", date: "28 Nov", type: "Spreadsheet", size: "92 KB" },
  { name: "Vendor rates.xlsx", kind: "sheet", date: "26 Nov", type: "Spreadsheet", size: "71 KB" },
  { name: "Drawing set A.pdf", kind: "pdf", date: "21 Nov", type: "PDF file", size: "6.2 MB" },
  { name: "Drawing set B.pdf", kind: "pdf", date: "21 Nov", type: "PDF file", size: "5.8 MB" },
  { name: "Contracts.pdf", kind: "pdf", date: "14 Nov", type: "PDF file", size: "3.1 MB" },
  { name: "Bank details.docx", kind: "doc", date: "2 Nov", type: "Document", size: "24 KB" },
];
const drawings: FileRow[] = [
  ["drawing 318.pdf", "pdf"], ["Drawing 318 copy.pdf", "pdf"], ["drawing 318 (2).pdf", "pdf"], ["318 drawing new.pdf", "pdf"], ["Drawing 318 rev.pdf", "pdf"], ["drawing_318_final.pdf", "pdf"],
  ["IMG drawing 318.jpg", "pic"], ["Drawing-318.dwg", "cad"], ["Drawing 318 old.dwg", "cad"], ["drawing 318 site.jpg", "pic"], ["Copy of drawing 318.pdf", "pdf"], ["drawing 318 signed.pdf", "pdf"],
].map(([name, kind], i) => ({ name, kind: kind as FileRow["kind"], date: `${28 - i * 2} Nov`, type: { pdf: "PDF file", pic: "Image", cad: "Drawing" }[kind] ?? "", size: `${(1.2 + i * 0.3).toFixed(1)} MB` }));

function AccessProblem({ scene }: { scene: Play }) {
  const { at } = scene;
  const q = useTyped("drawing 318", at("type"), scene.still, 70);
  const many = at("many");
  return (
    <Explorer path={[many ? "Search results" : "Confidential"]} searchIn="Confidential" query={q} total={many ? 148 : 8} many={many} selected={many ? 0 : 1} files={many ? drawings : confidential}>
      <Dialog open title="Share “Price list.xlsx”" at={[14, 36, 262, 306]}>
        <DialogLabel>Who can open it</DialogLabel>
        <DialogRow icon="link" title="Anyone with the link" note="No sign-in needed" bad />
        <DialogLabel>Opened by</DialogLabel>
        <DialogRow icon="users" title="Sales" end="Mon" />
        <DialogRow show={at("o1")} icon="users" title="Intern" end="Tue" />
        <DialogRow show={at("o2")} icon="users" title="Vendor" end="Wed" />
        <DialogRow show={at("o3")} icon="users" title="Former employee" end="Thu" bad />
      </Dialog>
    </Explorer>
  );
}

function AccessSolution({ scene }: { scene: Play }) {
  const { at } = scene;
  const q = useTyped("drawing 318", at("find"), scene.still, 70);
  const roles = at("roles");
  const found = at("found");
  const can = (text: string, kind: "done" | "idle" = "done") => (roles ? <Status kind={kind}>{text}</Status> : "…");
  return (
    <System scene={scene} nav="Documents" trail={found ? "1 result" : "All"} query={q} me={["Owner", "OW"]} cursor={{ to: at("find") ? "search" : "rest", hidden: !at("hand") || found }}>
      <Body panel={232}>
        <Pad>
          <Filters active={0} items={found ? [["Results", 1]] : [["All", 214], ["Restricted", 36], ["Shared", 12]]} />
          <Table cols={["auto", "104px"]} head={["Document", "Access"]}>
            {(found
              ? [["Drawing 318", "Version 3, latest", "3 roles"]]
              : [["Price list", "Version 6", "3 roles"], ["Salaries", "Version 12", "Owner"], ["Margins by product", "Version 4", "Owner"], ["Vendor rates", "Version 9", "2 roles"], ["Drawing set A", "Version 3", "3 roles"], ["Drawing set B", "Version 2", "3 roles"], ["Contracts", "Version 5", "2 roles"], ["Bank details", "Version 1", "Owner"]]
            ).map(([t, v, a], i) => (
              <Row key={t} selected={i === 0} enter={found}>
                <Cell title={t} sub={v} />
                <td>{a}</td>
              </Row>
            ))}
          </Table>
          {found && <Plan no="DRG-318" version="Version 3" />}
        </Pad>
        <Panel open title={found ? "Drawing 318" : "Price list"}>
          <Label>Access by role</Label>
          <Lines
            rows={[
              { label: "Owner", state: "Can edit" },
              { label: found ? "Projects" : "Sales head", state: can("Can view") },
              { label: found ? "Production" : "Accounts", state: can("Can view") },
              { label: "Everyone else", state: can("No access", "idle") },
            ]}
          />
          <Rule />
          <Label>Opened by</Label>
          <Lines
            rows={[
              { label: found ? "Projects" : "Sales head", state: "Today, 9:20 am", show: at("log") },
              { label: found ? "Production" : "Accounts", state: "Today, 10:42 am", show: at("log") },
            ]}
          />
        </Panel>
      </Body>
    </System>
  );
}

export const pairs: Pair[] = [
  {
    tab: "Approvals",
    problem: { title: "Approvals wait in four places.", line: "Requests arrive by email, chat, call and in person, and sit until someone chases them.", result: "Day 5, and still not ordered." },
    solution: { title: "Every approval is routed and reminded.", line: "Raised once, sent to the right person in order, with an automatic reminder when it stalls.", result: "Approved in one day." },
    steps: approvalSteps,
    label: {
      problem: "A purchase request is emailed, then chased by chat, on a call and in person. After five days it is still not ordered, because nothing is in writing.",
      solution: "The same request is submitted once. The department head approves it, Accounts is reminded automatically, and it is approved in one day.",
    },
    Problem: ApprovalProblem,
    Solution: ApprovalSolution,
  },
  {
    tab: "Approval record",
    problem: { title: "No one can say who approved what.", line: "Decisions made on calls and in passing leave no trace to check later.", result: "The approval cannot be found." },
    solution: { title: "Every decision leaves a record.", line: "Each step is logged with a name and a time, and the week’s approvals are visible to management.", result: "Every approval found in one click." },
    steps: recordSteps,
    label: {
      problem: "An auditor asks who approved a January payment. Searching the mailbox finds invoices but no approval, and no one remembers.",
      solution: "The payment is opened in the system. Every step shows who approved it and when, and management sees the week’s approvals.",
    },
    Problem: RecordProblem,
    Solution: RecordSolution,
  },
  {
    tab: "Versions",
    problem: { title: "Every file has four versions.", line: "Documents live in email, chats, laptops and shared drives, and no one is sure which copy is final.", result: "Two final files, two different totals." },
    solution: { title: "One place, one version.", line: "Every document in one system, with its history and the latest version marked.", result: "One latest version, sent." },
    steps: versionSteps,
    label: {
      problem: "A folder holds four files that all claim to be the final quotation. Two are opened, and their totals do not match.",
      solution: "The system holds one quotation with its version history. The latest version is marked and sent to the customer.",
    },
    Problem: VersionProblem,
    Solution: VersionSolution,
  },
  {
    tab: "Access",
    problem: { title: "Sensitive files are open to anyone, and slow to find.", line: "Pricing and drawings reach people who should not see them, and a search takes minutes.", result: "A former employee opened the price list." },
    solution: { title: "Access by role, found in seconds.", line: "Each role sees what it should, every opening is logged, and search finds the file at once.", result: "Only the right roles can open it." },
    steps: accessSteps,
    label: {
      problem: "A confidential price list can be opened by anyone with the link, and a former employee has opened it. A search for one drawing finds 148 files.",
      solution: "Each role has its own access to the price list and every opening is logged. The same search finds one drawing, the latest version.",
    },
    Problem: AccessProblem,
    Solution: AccessSolution,
  },
];
