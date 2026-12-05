import { Check, Checks, Doc, Flow, Ink, Note, Part, Ranked, Say, Track, Trend } from "@/components/kit/Doc";
import type { Step } from "@/lib/scene";

/**
 * Home, section 4. One problem followed through the five stages of an engagement, written
 * into one growth plan. Each stage has its own steps and its own part of the sheet.
 */
export type Stage = { name: string; tag?: string; line: string; steps: readonly Step[] };

export const stages: Stage[] = [
  {
    name: "Understand the business",
    tag: "Free",
    line: "A first conversation about where the business is going and what is holding it back.",
    steps: [{ id: "start", ms: 700 }, { id: "ask", ms: 1500 }, { id: "answer", ms: 1500 }, { id: "underline", ms: 2300 }],
  },
  {
    name: "Identify the gaps",
    line: "Time inside the business, seeing how work really happens, including the systems you already use.",
    steps: [{ id: "flow", ms: 1500 }, { id: "moves", ms: 900 }, { id: "stuck", ms: 1200 }, { id: "circle", ms: 1000 }, { id: "waits", ms: 2200 }],
  },
  {
    name: "Build the growth plan",
    line: "A plan made for your business: what to fix first, and how progress will be measured.",
    steps: [{ id: "list", ms: 1800 }, { id: "arrow", ms: 1000 }, { id: "sort", ms: 900 }, { id: "goal", ms: 1400 }, { id: "agreed", ms: 1900 }],
  },
  {
    name: "Put the plan into action",
    line: "We build the systems and ways of working, and train your team to use them.",
    steps: [{ id: "planned", ms: 1500 }, { id: "built", ms: 1200 }, { id: "live", ms: 1300 }, { id: "trained", ms: 2400 }],
  },
  {
    name: "Measure and improve",
    line: "Progress tracked against the goals in the plan, with support after go-live.",
    steps: [{ id: "again", ms: 1300 }, { id: "through", ms: 1100 }, { id: "closed", ms: 1100 }, { id: "rise", ms: 4000 }],
  },
];

export const planLabel =
  "A growth plan being written. In a first conversation the client says orders wait for approval. Approval is circled in how work flows today. It becomes the first thing to fix, with a goal, and the plan is agreed. The approval system goes live and the team is trained. Orders pass approval and progress reaches the goal.";

/** `has(id)`: has the story reached this step? `is(id)`: is it being written now? `now`: the stage in view. */
export function Plan({ has, is, now }: { has: (id: string) => boolean; is: (id: string) => boolean; now: number }) {
  const mark = (id: string) => ({ show: has(id), pen: is(id) });
  return (
    <Doc title="Growth plan" owner="Your business" part={now}>
      <Part label="First conversation">
        <Say who="StraViTech" show={has("ask")}>
          What is slowing you down?
        </Say>
        <Say who="You" show={has("answer")} reply>
          Orders{" "}
          <u>
            wait for approval.
            <Ink kind="under" {...mark("underline")} />
          </u>
        </Say>
      </Part>
      <Part label="How work flows today">
        <Flow
          show={has("flow")}
          item="Order"
          at={has("stuck") ? 2 : has("moves") ? 1 : 0}
          stuck={has("stuck")}
          steps={[
            { name: "Enquiry" },
            { name: "Quotation" },
            {
              name: "Approval",
              mark: (
                <>
                  <Ink kind="circle" {...mark("circle")} />
                  <Note {...mark("waits")}>waits for days</Note>
                </>
              ),
            },
            { name: "Delivery" },
          ]}
        />
      </Part>
      <Part label="What to fix first">
        <Ranked
          show={has("list")}
          sorted={has("sort")}
          items={[
            { title: "One version of every quotation", from: 0, rank: 1 },
            {
              title: "Approvals in one place",
              from: 1,
              rank: 0,
              note: (
                <Note tone="done" {...mark("goal")}>
                  goal: same day
                </Note>
              ),
            },
            { title: "Invoice on delivery", from: 2, rank: 2 },
          ]}
        >
          <Ink kind="up" tone="done" show={has("arrow") && !has("sort")} pen={is("arrow")} />
        </Ranked>
        <Check {...mark("agreed")}>Plan agreed, before anything is built</Check>
      </Part>
      <Part label="What gets built">
        <Track title="Approval system" stops={["Planned", "Built", "Live"]} at={has("live") ? 2 : has("built") ? 1 : has("planned") ? 0 : -1} />
        <Checks label="Team trained" show={has("trained")} items={["Sales", "Department heads", "Accounts", "Management"]} />
      </Part>
      <Part label="Progress">
        <Flow
          show={has("again")}
          item="Order"
          at={has("through") ? 3 : 0}
          steps={[{ name: "Enquiry" }, { name: "Quotation" }, { name: "Approval", mark: <Ink kind="circle" tone="done" {...mark("closed")} /> }, { name: "Delivery" }]}
        />
        <Trend show={has("rise")} goal="Goal: same-day approval" />
      </Part>
    </Doc>
  );
}
