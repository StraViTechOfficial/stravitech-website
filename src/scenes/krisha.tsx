import { Cursor } from "@/components/kit/Cursor";
import { Bar, Cell, Filters, Id, KBtn, Main, Row, Side, SideItem, SideLabel, Status, type StatusKind, Table, Toast, Tray, Who, Win } from "@/components/kit/Kit";
import { Bars, Block, DayBars, Figures, MacWindow, Page, Split } from "@/components/kit/Mac";
import { Field, Phone, PhoneCard, PhoneHead, Pill, Progress, Recent, Stars, Tabs, Tap, Tiles, type Tone } from "@/components/kit/Phone";
import { type Play, type Step, useTyped } from "@/lib/scene";

/**
 * Krisha Connect: one service ticket, from raised on the phone to resolved, while the admin panel moves
 * between its pages. The week's numbers agree on every page: 47 tickets raised, 44 completed, then one more.
 */
export const krishaSteps: readonly Step[] = [
  { id: "start", ms: 2200 },
  { id: "plus", ms: 300 },
  { id: "form", ms: 800 },
  { id: "machine", ms: 600 },
  { id: "issue", ms: 600 },
  { id: "type", ms: 1800 },
  { id: "raise", ms: 300 },
  { id: "raised", ms: 900 },
  { id: "arrive", ms: 1700 },
  { id: "toTickets", ms: 900 },
  { id: "tickets", ms: 1100 },
  { id: "toAssign", ms: 900 },
  { id: "press", ms: 250 },
  { id: "assigned", ms: 1500 },
  { id: "toEngineers", ms: 900 },
  { id: "engineers", ms: 1500 },
  { id: "onsite", ms: 1500 },
  { id: "report", ms: 1300 },
  { id: "rate", ms: 1400 },
  { id: "closed", ms: 600 },
  { id: "toAnalytics", ms: 900 },
  { id: "analytics", ms: 3800 },
  { id: "toDashboard", ms: 900 },
  { id: "dashboard", ms: 2600 },
];
export const krishaLabel =
  "Krisha Connect. A customer opens the phone app and raises a ticket for a machine breakdown. It appears in the admin panel, where an engineer is assigned. The customer follows each step, receives the service report and rates the job. The panel moves between its dashboard, tickets, engineers and analytics pages.";

const tickets: [string, string, string, string, StatusKind, string, string][] = [
  ["4-0006", "Surface grinder", "C-118", "Maintenance", "new", "In progress", "2"],
  ["4-0005", "Machining centre", "C-104", "Breakdown", "wait", "Assigned", "5"],
  ["4-0004", "CNC wire EDM", "C-131", "Spare part", "wait", "Assigned", "1"],
  ["4-0003", "Surface grinder", "C-097", "Installation", "done", "Completed", "4"],
  ["4-0002", "CNC wire EDM", "C-122", "Breakdown", "done", "Completed", "2"],
  ["4-0001", "Machining centre", "C-104", "Training", "done", "Completed", "5"],
  ["3-0011", "CNC wire EDM", "C-118", "Maintenance", "done", "Completed", "1"],
  ["3-0010", "Surface grinder", "C-126", "Breakdown", "done", "Completed", "3"],
  ["3-0009", "Machining centre", "C-131", "Spare part", "done", "Completed", "4"],
  ["3-0008", "CNC wire EDM", "C-104", "Installation", "done", "Completed", "2"],
];
const high = ["Breakdown", "Spare part"];

const engineers: [string, string, boolean, string][] = [
  ["1", "Senior service engineer", false, "12 Jan 2026"],
  ["2", "Service engineer", false, "12 Jan 2026"],
  ["3", "Senior service engineer", true, "12 Jan 2026"],
  ["4", "Service engineer", true, "3 Feb 2026"],
  ["5", "Application engineer", false, "3 Feb 2026"],
  ["6", "Service engineer", false, "16 Mar 2026"],
  ["7", "Application engineer", false, "6 Jul 2026"],
  ["8", "Service engineer", false, "6 Jul 2026"],
];

export function Krisha({ scene }: { scene: Play }) {
  const { at, is, still } = scene;
  const problem = useTyped("Wire keeps breaking mid-cut.", at("type"), still, 55);
  const isNew = at("arrive");
  const busy = at("assigned") && !at("closed");
  const raised = isNew ? 48 : 47;
  const closed = at("closed") ? 45 : 44;
  const free = busy ? 1 : 2;

  const page = at("dashboard") ? "dashboard" : at("analytics") ? "analytics" : at("engineers") ? "engineers" : at("tickets") ? "tickets" : "dashboard";
  const going = is("toTickets") ? "tickets" : is("toEngineers") ? "engineers" : is("toAnalytics") ? "analytics" : is("toDashboard") ? "dashboard" : null;
  const nav = (id: string) => ({ active: page === id, hover: going === id, cur: id });

  const ticket: [Tone, string] = at("closed") ? ["done", "Completed"] : at("onsite") ? ["wait", "In progress"] : at("assigned") ? ["info", "Assigned"] : ["info", "Submitted"];
  const home = !at("form") || at("dashboard");

  return (
    <>
      <MacWindow w={1020} h={640} accent="--krisha">
        <Win flush side={188}>
          <Side org="Krisha Connect" logo="/img/clients/krisha-mark.webp">
            <SideItem icon="home" label="Dashboard" {...nav("dashboard")} />
            <SideItem icon="chart" label="Analytics" {...nav("analytics")} />
            <SideLabel>Work</SideLabel>
            <SideItem icon="inbox" label="Tickets" count={raised} {...nav("tickets")} />
            <SideLabel>People</SideLabel>
            <SideItem icon="wrench" label="Engineers" {...nav("engineers")} />
            <SideItem icon="users" label="Customers" />
            <SideLabel>Catalogue</SideLabel>
            <SideItem icon="card" label="Products" />
          </Side>
          <Main>
            <Bar trail={["Krisha Connect", page[0].toUpperCase() + page.slice(1)]} end={<Tray count={isNew ? 1 : undefined} me="AD" />} />

            {page === "dashboard" && (
              <Page key="dashboard" title="Company overview" note="Last 7 days" tools={<KBtn>Export</KBtn>}>
                <Figures
                  items={[
                    { label: "Open tickets", value: raised - closed, note: at("assigned") ? "All assigned" : isNew ? "1 needs action" : "All assigned" },
                    { label: "Closed tickets", value: closed, note: `of ${raised} raised` },
                    { label: "Time to resolve", value: "9h 30m", note: "on average" },
                    { label: "Customer rating", value: "4.7", note: "out of 5" },
                  ]}
                />
                <Split cols="1fr 216px">
                  <Block title="Tickets over time">
                    <DayBars
                      max={12}
                      names={["Raised", "Completed"]}
                      days={[["Sat", 5, 4], ["Sun", 1, 2], ["Mon", 9, 8], ["Tue", 7, 7], ["Wed", 8, 8], ["Thu", 11, 10], ["Fri", raised - 41, closed - 39]]}
                    />
                  </Block>
                  <Block title="Engineers on duty" end={<span>{free} free</span>}>
                    <Duty busy={busy} />
                  </Block>
                </Split>
              </Page>
            )}

            {page === "tickets" && (
              <Page key="tickets" title="Tickets" note="Last 7 days" tools={<KBtn>Export</KBtn>}>
                <Filters active={0} items={[["All", raised], ["Needs action", at("assigned") ? 0 : 1], ["Assigned", at("assigned") ? 3 : 2], ["In progress", 1], ["Completed", closed]]} />
                <Table cols={["144px", "130px", "100px", "74px", "116px", "auto"]} head={["Ticket no.", "Product", "Issue type", "Priority", "Status", "Assign to"]}>
                  <Row enter selected>
                    <Id>TKT-261204-0007</Id>
                    <Cell title="CNC wire EDM" sub="C-131" />
                    <td>Breakdown</td>
                    <td>High</td>
                    <td>
                      <Status kind={at("assigned") ? "wait" : "stop"}>{at("assigned") ? "Assigned" : "Needs action"}</Status>
                    </td>
                    <td>
                      {at("assigned") ? (
                        <Who name="Engineer 3" initials="E3" />
                      ) : (
                        <KBtn primary hover={is("toAssign")} press={is("press")} cur="assign">
                          Assign
                        </KBtn>
                      )}
                    </td>
                  </Row>
                  {tickets.map(([no, product, customer, issue, kind, label, eng]) => (
                    <Row key={no}>
                      <Id>{`TKT-26120${no}`}</Id>
                      <Cell title={product} sub={customer} />
                      <td>{issue}</td>
                      <td>{high.includes(issue) ? "High" : "Medium"}</td>
                      <td>
                        <Status kind={kind}>{label}</Status>
                      </td>
                      <td>
                        <Who name={`Engineer ${eng}`} initials={`E${eng}`} />
                      </td>
                    </Row>
                  ))}
                </Table>
              </Page>
            )}

            {page === "engineers" && (
              <Page key="engineers" title="Engineers" note="8 engineers, 5 on duty today" tools={<KBtn primary>Add engineer</KBtn>}>
                <Filters active={0} items={[["All", 8], ["Waiting for approval", 0], ["Active", 8], ["Deactivated", 0]]} />
                <Table cols={["146px", "190px", "94px", "140px", "auto"]} head={["Engineer", "Designation", "Status", "Availability", "Joined"]}>
                  {engineers.map(([n, job, isFree, joined]) => {
                    const ok = isFree && !(n === "3" && busy);
                    return (
                      <Row key={n} selected={n === "3"}>
                        <td>
                          <Who name={`Engineer ${n}`} initials={`E${n}`} />
                        </td>
                        <td>{job}</td>
                        <td>Active</td>
                        <td>
                          <Status kind={ok ? "done" : n === "3" ? "wait" : "idle"}>{ok ? "Available" : "Unavailable"}</Status>
                        </td>
                        <td>{joined}</td>
                      </Row>
                    );
                  })}
                </Table>
              </Page>
            )}

            {page === "analytics" && (
              <Page key="analytics" title="Analytics" note="Last 7 days" tools={<KBtn>Export</KBtn>}>
                <Figures
                  items={[
                    { label: "Fixed first time", value: "91%", note: "in a single visit" },
                    { label: "Time to resolve", value: "9h 30m", note: "on average" },
                    { label: "Delayed", value: 0, note: "visits overdue" },
                  ]}
                />
                <Split cols="1fr 1fr">
                  <Block title="Tickets by issue type">
                    <Bars strong rows={[["Machine breakdown", 18], ["Periodic maintenance", 12], ["Spare part", 8], ["Installation", 6], ["Training", 4]]} />
                  </Block>
                  <Block title="Completed by engineer">
                    <Bars rows={[["Engineer 1", 10], ["Engineer 4", 10], ["Engineer 2", 9], ["Engineer 3", 9], ["Engineer 5", 7]]} />
                  </Block>
                </Split>
              </Page>
            )}
            <Toast open={is("arrive") || is("toTickets")} icon="bell" title="New ticket" note="CNC wire EDM, C-131" />
          </Main>
        </Win>
      </MacWindow>

      <Phone turn={!at("arrive") || (at("onsite") && !at("toAnalytics"))} screen={home ? 0 : at("raised") ? 2 : 1}>
        {[
          <>
            <PhoneHead title="Good morning" note="Customer C-131" />
            <Tiles
              items={[
                { icon: "inbox", tone: "info", n: 0, label: "Open" },
                { icon: "clock", tone: "wait", n: 0, label: "In progress" },
                { icon: "check", tone: "done", n: at("closed") ? 3 : 2, label: "Completed" },
                { icon: "cross", tone: "stop", n: 0, label: "Cancelled" },
              ]}
            />
            <PhoneCard title="Recent activity">
              <Recent
                rows={[
                  ...(at("closed") ? [{ no: "261204-0007", what: "CNC wire EDM", tone: "done" as const, state: "Completed" }] : []),
                  { no: "261203-0009", what: "Machining centre", tone: "done", state: "Completed" },
                  { no: "261202-0004", what: "Surface grinder", tone: "done", state: "Completed" },
                ]}
              />
            </PhoneCard>
            <Tabs press={is("plus")} items={[["home", "Home"], ["inbox", "Tickets"], ["wrench", "Machines"], ["dots", "More"]]} />
          </>,
          <>
            <PhoneHead back title="Raise a ticket" />
            <Field label="Machine" value={at("machine") ? "CNC wire EDM" : ""} />
            <Field label="Issue type" value={at("issue") ? "Machine breakdown" : ""} />
            <Field label="Describe the problem" value={problem} tall />
            <Field label="Priority" value={at("issue") ? "High" : ""} />
            <Tap press={is("raise")}>Raise ticket</Tap>
          </>,
          <>
            <PhoneHead back title="TKT-261204-0007" note="CNC wire EDM" />
            <div style={{ display: "flex", gap: 6 }}>
              <Pill tone={ticket[0]}>{ticket[1]}</Pill>
              <Pill tone="wait">High priority</Pill>
            </div>
            <PhoneCard title="Progress">
              <Progress
                steps={[
                  { name: "Ticket raised", done: true },
                  { name: "Engineer assigned", done: at("assigned") },
                  { name: "Visit scheduled", done: at("engineers") },
                  { name: "In progress", done: at("onsite") },
                  { name: "Completed", done: at("closed") },
                ]}
              />
            </PhoneCard>
            <PhoneCard title={at("report") ? "Service report" : "Problem"}>{at("report") ? "Wire tension roller replaced. Test cut clean." : "Wire keeps breaking mid-cut."}</PhoneCard>
            <PhoneCard title={at("report") ? "Rate the service" : "Engineer"}>
              {at("report") ? <Stars on={at("rate")} /> : at("assigned") ? "Engineer 3, senior service engineer" : "Matching an engineer"}
            </PhoneCard>
          </>,
        ]}
      </Phone>
      <span data-cur="rest" style={{ position: "absolute", left: 560, top: 430 }} />
      <Cursor to={is("toAssign") || is("press") ? "assign" : (going ?? "rest")} press={is("press")} hidden={still || !at("arrive") || is("dashboard")} />
    </>
  );
}

/** Who is on duty, and who is out on a job. */
const Duty = ({ busy }: { busy: boolean }) => (
  <div style={{ display: "grid", gap: 31 }}>
    {["1", "2", "3", "4", "5"].map((n) => {
      const free = n === "4" || (n === "3" && !busy);
      return (
        <div key={n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Who name={`Engineer ${n}`} initials={`E${n}`} />
          <Status kind={free ? "done" : "wait"}>{free ? "Free" : "On a job"}</Status>
        </div>
      );
    })}
  </div>
);
