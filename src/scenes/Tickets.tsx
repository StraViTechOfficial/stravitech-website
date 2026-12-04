import { Cursor } from "@/components/kit/Cursor";
import { Bar, Body, Cell, Id, KBtn, Main, Pad, Row, Side, SideItem, SideLabel, Stat, Stats, Status, Table, Toast, Who, Win } from "@/components/kit/Kit";
import type { Scene, Step } from "@/lib/scene";

/** Reference screen 2: a service-ticket board. A new request arrives and gets an owner in one click. */
export const ticketsSteps: readonly Step[] = [
  { id: "rest", ms: 1200 },
  { id: "arrive", ms: 1300 },
  { id: "toAssign", ms: 900 },
  { id: "press", ms: 350 },
  { id: "assigned", ms: 3200 },
];

export const ticketsLabel =
  "A service-ticket screen. A new request about a coolant pump arrives from a customer. The coordinator assigns it to the nearest engineer; the ticket shows its owner and a visit time, and the engineer is notified.";

const rows = [
  { id: "#1043", issue: "Hydraulic leak, press 2", cust: "Apex Forgings, Chakan", eng: ["R. Kale", "RK"], due: "Today, 2:00 pm", st: ["wait", "Assigned"] },
  { id: "#1042", issue: "Spindle alignment", cust: "Vertex Auto Components", eng: ["R. Kale", "RK"], due: "Today, 4:30 pm", st: ["wait", "Assigned"] },
  { id: "#1041", issue: "Annual maintenance, line 1", cust: "Sahyadri Polymers", eng: ["P. Dange", "PD"], due: "On site since 9:40 am", st: ["idle", "On site"] },
  { id: "#1040", issue: "Controller fault, CNC 4", cust: "Apex Forgings, Chakan", eng: ["A. Sayyed", "AS"], due: "Closed 3 Dec", st: ["done", "Closed"] },
  { id: "#1039", issue: "Calibration visit", cust: "Nirmal Castings", eng: ["R. Kale", "RK"], due: "Closed 3 Dec", st: ["done", "Closed"] },
  { id: "#1038", issue: "Lubrication line blocked", cust: "Vertex Auto Components", eng: ["P. Dange", "PD"], due: "Closed 2 Dec", st: ["done", "Closed"] },
] as const;

export function Tickets({ scene }: { scene: Scene }) {
  const { at, is } = scene;
  const arrived = at("arrive");
  const assigned = at("assigned");

  return (
    <Win>
      <Side org="Krisha Service">
        <SideItem icon="wrench" label="Tickets" count={assigned ? 14 : arrived ? 14 : 13} active />
        <SideItem icon="users" label="Engineers" count={6} />
        <SideItem icon="building" label="Customers" />
        <SideItem icon="calendar" label="Visits" />
        <SideLabel>Reports</SideLabel>
        <SideItem icon="clock" label="Response time" />
        <SideItem icon="chart" label="Tickets by machine" />
      </Side>
      <Main>
        <Bar trail={["Tickets", "Open"]} search="Search tickets" />
        <Body>
          <Pad>
            <Stats>
              <Stat label="Open" value={arrived ? 14 : 13} changed={arrived && !assigned} />
              <Stat label="Unassigned" value={arrived && !assigned ? 1 : 0} changed={arrived && !assigned} />
              <Stat label="On site now" value={4} />
              <Stat label="Closed this week" value={38} />
            </Stats>
            <Table cols={["62px", "auto", "168px", "128px", "148px", "112px"]} head={["Ticket", "Issue", "Customer", "Engineer", "Visit", "Status"]}>
              {arrived && (
                <Row enter selected={!assigned}>
                  <Id>#1044</Id>
                  <Cell title="Coolant pump trip, line 3" />
                  <td>Sahyadri Polymers</td>
                  <td>
                    {assigned ? (
                      <Who name="P. Dange" initials="PD" />
                    ) : (
                      <KBtn hover={is("toAssign")} press={is("press")} cur="assign">
                        Assign nearest
                      </KBtn>
                    )}
                  </td>
                  <td>{assigned ? "Today, 3:30 pm" : "—"}</td>
                  <td>{assigned ? <Status kind="new">Assigned</Status> : <Status kind="stop">No owner</Status>}</td>
                </Row>
              )}
              {rows.map((r) => (
                <Row key={r.id}>
                  <Id>{r.id}</Id>
                  <Cell title={r.issue} />
                  <td>{r.cust}</td>
                  <td>
                    <Who name={r.eng[0]} initials={r.eng[1]} />
                  </td>
                  <td>{r.due}</td>
                  <td>
                    <Status kind={r.st[0]}>{r.st[1]}</Status>
                  </td>
                </Row>
              ))}
            </Table>
          </Pad>
        </Body>
        <Toast open={assigned} icon="bell" title="P. Dange notified" note="Customer sent the visit time" />
      </Main>
      <span data-cur="rest" style={{ position: "absolute", left: 700, top: 500 }} />
      <Cursor to={at("toAssign") && !assigned ? "assign" : "rest"} press={is("press")} hidden={scene.still} />
    </Win>
  );
}
