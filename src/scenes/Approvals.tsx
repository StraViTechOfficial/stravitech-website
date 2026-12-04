import { Cursor } from "@/components/kit/Cursor";
import { Actions, Amt, Bar, Body, Cell, Facts, Hop, Id, KBtn, Label, Main, Pad, Panel, Route, Row, Rule, Side, SideItem, SideLabel, Stat, Stats, Status, Table, Toast, Who, Win } from "@/components/kit/Kit";
import type { Scene, Step } from "@/lib/scene";

/** Reference screen 1: an approvals queue. A department head approves a purchase request and it moves on by itself. */
export const approvalsSteps: readonly Step[] = [
  { id: "rest", ms: 1300 },
  { id: "toRow", ms: 900 },
  { id: "open", ms: 1100 },
  { id: "toApprove", ms: 900 },
  { id: "press", ms: 350 },
  { id: "approved", ms: 1200 },
  { id: "routed", ms: 3200 },
];

export const approvalsLabel =
  "An approvals screen. A purchase request for copper busbar, 4,86,300 rupees, has waited two days. The department head opens it and approves; the system records the approval, sends the request to Accounts and sets a reminder.";

const rows = [
  { id: "PR-2416", item: "Servo drive, 2 kW × 3", dept: "Maintenance", by: ["A. Shaikh", "AS"], amt: "2,14,500", with: "You", st: ["wait", "Waiting · day 1"] },
  { id: "PR-2415", item: "Hydraulic oil, 210 L × 4", dept: "Stores", by: ["R. Kulkarni", "RK"], amt: "96,800", with: "Accounts", st: ["idle", "With Accounts"] },
  { id: "PR-2413", item: "Control panel enclosure × 2", dept: "Projects", by: ["P. Deshmukh", "PD"], amt: "5,42,000", with: "Owner", st: ["idle", "With owner"] },
  { id: "PR-2412", item: "Cable tray, 300 mm × 60 m", dept: "Projects", by: ["P. Deshmukh", "PD"], amt: "1,28,400", with: "—", st: ["done", "Approved"] },
  { id: "PR-2410", item: "Safety gloves × 200", dept: "Stores", by: ["S. Jadhav", "SJ"], amt: "38,000", with: "—", st: ["done", "Approved"] },
  { id: "PR-2409", item: "Spindle bearing set × 2", dept: "Maintenance", by: ["A. Shaikh", "AS"], amt: "1,76,250", with: "—", st: ["done", "Approved"] },
] as const;

export function Approvals({ scene }: { scene: Scene }) {
  const { at, is } = scene;
  const open = at("open");
  const approved = at("approved");
  const routed = at("routed");
  const cursorAt = at("toApprove") ? "approve" : at("toRow") ? "row" : "rest";

  return (
    <Win>
      <Side org="Meridian Works">
        <SideItem icon="inbox" label="Approvals" count={approved ? 1 : 2} active />
        <SideItem icon="file" label="Purchase requests" count={7} />
        <SideItem icon="building" label="Vendors" />
        <SideItem icon="card" label="Payments" />
        <SideLabel>Reports</SideLabel>
        <SideItem icon="chart" label="Spend by department" />
        <SideItem icon="clock" label="Approval time" />
      </Side>
      <Main>
        <Bar trail={["Approvals", "Purchase requests"]} search="Search requests" />
        <Body panel={open ? 300 : 0}>
          <Pad>
            <Stats>
              <Stat label="Waiting for you" value={approved ? 1 : 2} changed={approved} />
              <Stat label="With others" value={routed ? 3 : 2} changed={routed} />
              <Stat label="Approved in December" value={31} />
              <Stat label="Average time" value="1.4 days" />
            </Stats>
            <Table cols={open ? ["78px", "auto", "96px", "132px"] : ["78px", "auto", "150px", "96px", "150px"]} head={open ? ["Request", "Item", "Amount", "Status"] : ["Request", "Item", "Raised by", "Amount", "Status"]}>
              <Row hover={is("toRow")} selected={open} cur="row">
                <Id>PR-2417</Id>
                <Cell title="Busbar, copper × 8" sub="Stores" />
                {!open && (
                  <td>
                    <Who name="R. Kulkarni" initials="RK" />
                  </td>
                )}
                <Amt>₹4,86,300</Amt>
                <td>{routed ? <Status kind="new">With Accounts</Status> : approved ? <Status kind="new">Approved</Status> : <Status kind="wait">Waiting · day 2</Status>}</td>
              </Row>
              {rows.map((r) => (
                <Row key={r.id}>
                  <Id>{r.id}</Id>
                  <Cell title={r.item} sub={r.dept} />
                  {!open && (
                    <td>
                      <Who name={r.by[0]} initials={r.by[1]} />
                    </td>
                  )}
                  <Amt>₹{r.amt}</Amt>
                  <td>
                    <Status kind={r.st[0]}>{r.st[1]}</Status>
                  </td>
                </Row>
              ))}
            </Table>
          </Pad>
          <Panel open={open} title="PR-2417 · Busbar, copper × 8">
            <Facts
              rows={[
                ["Amount", "₹4,86,300"],
                ["Vendor", "Shree Metals, Chakan"],
                ["Needed by", "12 Dec"],
                ["Raised", "2 Dec · R. Kulkarni"],
              ]}
            />
            <Rule />
            <Label>Approval route</Label>
            <Route>
              <Hop state="done" title="Raised by Stores" note="2 Dec, 10:14 am" />
              <Hop state={approved ? "new" : "now"} title="Department head" note={approved ? "Approved by you · 4 Dec, 11:02 am" : "Waiting for you · 2 days"} />
              <Hop state={routed ? "now" : "next"} title="Accounts" note={routed ? "M. Joshi notified · reminder in 24 h" : "M. Joshi · next"} />
              <Hop state="skip" title="Owner" note="Only above ₹5,00,000" />
            </Route>
            <Actions>
              <KBtn primary hover={is("toApprove")} press={is("press")} off={approved} cur="approve">
                {approved ? "Approved" : "Approve"}
              </KBtn>
              <KBtn off={approved}>Send back</KBtn>
            </Actions>
          </Panel>
        </Body>
        <Toast open={routed} title="Sent to Accounts" note="Reminder set for 24 h" />
      </Main>
      <span data-cur="rest" style={{ position: "absolute", left: 620, top: 520 }} />
      <Cursor to={cursorAt} press={is("press")} hidden={scene.still} />
    </Win>
  );
}
