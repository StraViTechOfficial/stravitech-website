import { rupees } from "@/components/kit/App";
import { Board, type Deal } from "@/components/kit/Board";
import { Cursor } from "@/components/kit/Cursor";
import type { IconName } from "@/components/kit/Icon";
import { Bar, KBtn, Main, Side, SideItem, SideLabel, Toast, Tray, Win } from "@/components/kit/Kit";
import { Bars, Block, DayBars, Figures, MacWindow, Page, Split } from "@/components/kit/Mac";
import { Phone, PhoneCard, PhoneHead, Progress, Recent, Tabs, Tap, Tiles } from "@/components/kit/Phone";
import type { Play, Step } from "@/lib/scene";

/** A quotation has had no reply for a week. The CRM reminds the salesperson, who calls and wins the deal; the pipeline and the dashboard follow. Today is Friday 4 December. */
export const crmSteps: readonly Step[] = [
  { id: "start", ms: 1500 },
  { id: "due", ms: 2000 },
  { id: "open", ms: 2000 },
  { id: "tapCall", ms: 300 },
  { id: "called", ms: 1400 },
  { id: "toPipeline", ms: 900 },
  { id: "pipeline", ms: 1900 },
  { id: "tapWon", ms: 300 },
  { id: "won", ms: 2600 },
  { id: "toDash", ms: 900 },
  { id: "dash", ms: 3000 },
];

export const crmLabel =
  "A CRM on a desktop and a phone. A quotation for control panels has had no reply for a week, so the salesperson’s phone shows a reminder. They log the call and mark the deal as won. The deal moves across the sales pipeline, an order goes to production and the dashboard updates.";

const cols = ["New", "Quoted", "Agreed", "Won"];
const deal = (id: string, what: string, who: string, value: number, next: string): Deal => ({ id, what, who, value, next });
const main = deal("E-1038", "Control panels × 12", "Food processing plant", 864000, "");
const rest: Record<string, Deal[]> = {
  New: [
    deal("E-1052", "Cable trays × 240", "Construction company", 312000, "Mon 7"),
    deal("E-1051", "Motor starters × 30", "Pump manufacturer", 246500, "Mon 7"),
    deal("E-1050", "Conveyor spares", "Cement plant", 184000, "Tue 8"),
    deal("E-1049", "Junction boxes × 60", "Solar installer", 97200, "Wed 9"),
  ],
  Quoted: [
    deal("E-1041", "Copper busbar × 8", "Switchgear maker", 486300, "Mon 7"),
    deal("E-1040", "Lighting panels × 10", "Warehouse operator", 390000, "Tue 8"),
    deal("E-1036", "Servo drives × 4", "Tool room", 286000, "Thu 10"),
  ],
  Agreed: [
    deal("E-1034", "Transformer, 500 kVA", "Cold storage", 1475000, "Mon 7"),
    deal("E-1031", "Yearly service", "Dairy", 620000, "Wed 9"),
    deal("E-1030", "Pump starters × 14", "Irrigation company", 238000, "Fri 11"),
  ],
  Won: [
    deal("E-1029", "Soft starters × 5", "Water utility", 342000, "3 Dec"),
    deal("E-1027", "Enclosures × 20", "Machine builder", 518000, "2 Dec"),
    deal("E-1022", "Relay modules × 90", "Lift manufacturer", 171000, "1 Dec"),
  ],
};
const sum = (list: Deal[]) => list.reduce((n, d) => n + d.value, 0);

const menu: [string, [IconName, string, number?][]][] = [
  ["", [["home", "Dashboard"], ["rows", "Pipeline"], ["inbox", "Enquiries", 4], ["calendar", "Follow-ups"]]],
  ["Records", [["users", "Customers"], ["file", "Quotations"]]],
  ["Reports", [["chart", "Forecast"], ["flag", "Won and lost"]]],
];

export function Crm({ scene: { at, is, still } }: { scene: Play }) {
  const called = at("called");
  const won = at("won");
  const page = at("pipeline") && !at("dash") ? "Pipeline" : "Dashboard";
  const going = is("toPipeline") ? "Pipeline" : is("toDash") ? "Dashboard" : undefined;
  const now: Deal = { ...main, next: won ? "Today" : called ? "Confirmed" : "Call today", due: !called };
  const deals: Record<string, Deal[]> = won ? { ...rest, Won: [now, ...rest.Won] } : { ...rest, Quoted: [now, ...rest.Quoted] };
  const open = cols.slice(0, 3).flatMap((c) => deals[c]);
  const made = called ? 5 : 4;

  return (
    <>
      <MacWindow w={1020} h={640} accent="--biz">
        <Win flush side={188}>
          <Side org="Your business">
            {menu.map(([label, items]) => (
              <div key={label} style={{ display: "contents" }}>
                {label && <SideLabel>{label}</SideLabel>}
                {items.map(([icon, name, n]) => (
                  <SideItem key={name} icon={icon} label={name} count={name === "Follow-ups" ? 5 - made : n} active={name === page} hover={name === going} cur={name} />
                ))}
              </div>
            ))}
          </Side>
          <Main>
            <Bar trail={["Sales", page]} end={<Tray me="SH" />} />
            {page === "Dashboard" ? (
              <Page key="dash" title="Sales this week" note="Friday, 4 December" tools={<KBtn>Export</KBtn>}>
                <Figures
                  items={[
                    { label: "Open deals", value: rupees(sum(open)), note: `${open.length} deals` },
                    { label: "Won in December", value: rupees(sum(deals.Won)), note: `${deals.Won.length} deals` },
                    { label: "Follow-ups today", value: `${made} of 5`, note: made === 5 ? "all made" : "1 to make" },
                  ]}
                />
                <Split cols="1fr 236px">
                  <Block title="Follow-ups">
                    <DayBars max={8} names={["Due", "Made"]} days={[["Mon", 4, 4], ["Tue", 6, 6], ["Wed", 3, 3], ["Thu", 7, 7], ["Fri", 5, made]]} />
                  </Block>
                  <Block title="Enquiries by source" end={<span>23</span>}>
                    <Bars strong rows={[["Website", 9], ["Referrals", 6], ["Search", 5], ["WhatsApp", 3]]} />
                  </Block>
                </Split>
              </Page>
            ) : (
              <Page key="pipe" title="Pipeline" note={`${rupees(sum(open))} in ${open.length} open deals`} tools={<KBtn primary>New enquiry</KBtn>}>
                <Board cols={cols} deals={deals} open={main.id} />
              </Page>
            )}
            <Toast open={is("won") || is("toDash")} title="Order SO-2391 created" note="Sent to Production" />
          </Main>
        </Win>
      </MacWindow>
      <span data-cur="rest" style={{ position: "absolute", left: 600, top: 440 }} />
      <Cursor to={going ?? "rest"} hidden={still} />

      <Phone turn={at("due") && !at("toDash")} screen={at("open") && !at("dash") ? 1 : 0}>
        {[
          <>
            <PhoneHead title="Good morning" note="Sales engineer" />
            <Tiles
              items={[
                { icon: "phone", tone: "wait", n: 5 - made, label: "To call" },
                { icon: "check", tone: "done", n: made, label: "Called" },
                { icon: "file", tone: "info", n: deals.Quoted.length, label: "Quoted" },
                { icon: "flag", tone: "done", n: deals.Won.length, label: "Won" },
              ]}
            />
            <PhoneCard title={called ? "Today" : "Follow-up due today"} show={at("due")}>
              <Recent rows={[{ no: main.what, what: main.who, tone: won ? "done" : "wait", state: won ? "Won" : "Call" }]} />
            </PhoneCard>
            <Tabs items={[["home", "Home"], ["rows", "Deals"], ["users", "People"], ["dots", "More"]]} />
          </>,
          <>
            <PhoneHead back title={main.what} note={main.who} />
            <PhoneCard title={rupees(main.value)}>Quotation Q-418, sent 27 Nov</PhoneCard>
            <PhoneCard title="History">
              <Progress
                steps={[
                  { name: "Website enquiry", done: true },
                  { name: "Site visit", done: true },
                  { name: "Quotation sent", done: true },
                  { name: called ? "Called, order confirmed" : "Follow-up call", done: called },
                  { name: "Won", done: won },
                ]}
              />
            </PhoneCard>
            <PhoneCard title="Contact">Purchase head</PhoneCard>
            <Tap press={is("tapCall") || is("tapWon")}>{won ? "Order SO-2391" : called ? "Mark as won" : "Log call"}</Tap>
          </>,
        ]}
      </Phone>
    </>
  );
}
