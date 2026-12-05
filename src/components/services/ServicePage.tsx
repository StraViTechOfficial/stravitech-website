import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/kit/Icon";
import { clients } from "@/lib/clients";
import { areas, findService, type Service, servicePath, stages } from "../../../content/services";
import { approvalWorkflow } from "../../../content/services/approval-workflow-system";
import { automation } from "../../../content/services/business-process-automation";
import { billing } from "../../../content/services/billing-invoicing-software";
import { customCrm } from "../../../content/services/custom-crm-development";
import { customErp } from "../../../content/services/custom-erp-development";
import { customSoftware } from "../../../content/services/custom-software-development";
import { financialSystem } from "../../../content/services/financial-system";
import { digitalMarketing } from "../../../content/services/digital-marketing";
import { processImprovement } from "../../../content/services/business-process-improvement";
import { mobileApps } from "../../../content/services/mobile-app-development";
import { operationsSystem } from "../../../content/services/operations-management-system";
import { growthStrategy } from "../../../content/services/growth-strategy-consulting";
import { googleProfile } from "../../../content/services/google-business-profile";
import { organisationalStructure } from "../../../content/services/organisational-structure-consulting";
import { seo } from "../../../content/services/seo";
import { website } from "../../../content/services/website-design-development";
import { Anatomy } from "./approval/Anatomy";
import { Requests } from "./approval/Requests";
import { Work as ApprovalWork } from "./approval/Work";
import { Circuit } from "./automation/Circuit";
import { Rule } from "./automation/Rule";
import { Work as AutomationWork } from "./automation/Work";
import { Month } from "./billing/Month";
import { Paper } from "./billing/Paper";
import { Work as BillingWork } from "./billing/Work";
import { Layers } from "./growth/Layers";
import { Plan } from "./growth/Plan";
import { Year } from "./growth/Year";
import { Desk } from "./crm/Desk";
import { Enquiries } from "./crm/Enquiries";
import { Work as CrmWork } from "./crm/Work";
import { Records } from "./erp/Records";
import { Trail } from "./erp/Trail";
import { Work as ErpWork } from "./erp/Work";
import { Accounts } from "./finance/Accounts";
import { Quarter as Cash } from "./finance/Quarter";
import { Work as FinanceWork } from "./finance/Work";
import { Calendar } from "./marketing/Calendar";
import { Channels } from "./marketing/Channels";
import { Work as MarketingWork } from "./marketing/Work";
import { Contact, Invite, Title } from "./Parts";
import { Day } from "./mobile/Day";
import { System } from "./mobile/System";
import { Work as MobileWork } from "./mobile/Work";
import { Board } from "./operations/Board";
import { Quarter } from "./operations/Quarter";
import { Work as OperationsWork } from "./operations/Work";
import { ProcessMap } from "./process/Map";
import { Orders } from "./process/Orders";
import { Work as ProcessWork } from "./process/Work";
import { Profile } from "./profile/Profile";
import { Searches } from "./profile/Searches";
import { Work as ProfileWork } from "./profile/Work";
import { Jobs } from "./software/Jobs";
import { Screen } from "./software/Screen";
import { Work as SoftwareWork } from "./software/Work";
import { Decisions } from "./structure/Decisions";
import { Handbook } from "./structure/Handbook";
import { Work } from "./structure/Work";
import { Positions } from "./seo/Positions";
import { Result as SeoResult } from "./seo/Result";
import { Work as SeoWork } from "./seo/Work";
import { SiteMap } from "./website/SiteMap";
import { Visits } from "./website/Visits";
import { Work as WebsiteWork } from "./website/Work";
import s from "./services.module.css";

const Intro = ({ service: v }: { service: Service }) => (
  <>
    <nav className={s.crumbs} aria-label="Breadcrumb">
      <Link href="/services/">Services</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{v.name}</span>
    </nav>
    <Title lines={v.h1} />
    <div className={s.intro}>
      <p className="lede">{v.lede}</p>
      <Contact topic={v.topic} />
    </div>
  </>
);

/** The first three sections, for services that do not have their own drawings yet. */
const Opening = ({ service: v }: { service: Service }) => (
  <>
    <section className={s.hero}>
      <div className="wrap">
        <Intro service={v} />
      </div>
    </section>

    {v.change && (
      <section className="sec" aria-labelledby="change-title">
        <div className="wrap">
          <h2 id="change-title" className={s.h2}>
            {v.change.h2}
          </h2>
          <table className={s.change}>
            <thead>
              <tr>
                <th scope="col">Today</th>
                <th scope="col">What takes its place</th>
              </tr>
            </thead>
            <tbody>
              {v.change.rows.map(([today, after]) => (
                <tr key={today}>
                  <td>{today}</td>
                  <td>{after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    )}

    <section className="sec" aria-labelledby="included-title">
      <div className={`wrap ${s.split}`}>
        <div className={s.stick}>
          <h2 id="included-title">{v.included.h2}</h2>
          <Link className="tlink" href="/contact/">
            Talk to us about {v.topic.replace(/\bour\b/, "your")}
          </Link>
        </div>
        <dl className={s.included}>
          {v.included.items.map(([name, line]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{line}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  </>
);

/** The first three sections of the services that have their own drawings: the opening, how it works, what you receive. */
const drawn: Record<string, (v: Service) => React.ReactNode> = {
  [digitalMarketing.slug]: (v) => (
    <>
      <Channels>
        <Intro service={v} />
      </Channels>
      <MarketingWork />
      <Calendar {...v.included} topic={v.topic} />
    </>
  ),
  [googleProfile.slug]: (v) => (
    <>
      <Searches>
        <Intro service={v} />
      </Searches>
      <ProfileWork />
      <Profile {...v.included} topic={v.topic} />
    </>
  ),
  [growthStrategy.slug]: (v) => (
    <>
      <Year>
        <Intro service={v} />
      </Year>
      <Plan />
      <Layers {...v.included} topic={v.topic} />
    </>
  ),
  [organisationalStructure.slug]: (v) => (
    <>
      <Decisions>
        <Intro service={v} />
      </Decisions>
      <Work />
      <Handbook {...v.included} topic={v.topic} />
    </>
  ),
  [approvalWorkflow.slug]: (v) => (
    <>
      <Requests>
        <Intro service={v} />
      </Requests>
      <ApprovalWork />
      <Anatomy {...v.included} topic={v.topic} />
    </>
  ),
  [processImprovement.slug]: (v) => (
    <>
      <Orders>
        <Intro service={v} />
      </Orders>
      <ProcessWork />
      <ProcessMap {...v.included} topic={v.topic} />
    </>
  ),
  [customSoftware.slug]: (v) => (
    <>
      <Jobs>
        <Intro service={v} />
      </Jobs>
      <SoftwareWork />
      <Screen {...v.included} topic={v.topic} />
    </>
  ),
  [mobileApps.slug]: (v) => (
    <>
      <Day>
        <Intro service={v} />
      </Day>
      <MobileWork />
      <System {...v.included} topic={v.topic} />
    </>
  ),
  [customCrm.slug]: (v) => (
    <>
      <Enquiries>
        <Intro service={v} />
      </Enquiries>
      <CrmWork />
      <Desk {...v.included} topic={v.topic} />
    </>
  ),
  [billing.slug]: (v) => (
    <>
      <Month>
        <Intro service={v} />
      </Month>
      <BillingWork />
      <Paper {...v.included} topic={v.topic} />
    </>
  ),
  [automation.slug]: (v) => (
    <>
      <Circuit>
        <Intro service={v} />
      </Circuit>
      <AutomationWork />
      <Rule {...v.included} topic={v.topic} />
    </>
  ),
  [operationsSystem.slug]: (v) => (
    <>
      <Quarter>
        <Intro service={v} />
      </Quarter>
      <OperationsWork />
      <Board {...v.included} topic={v.topic} />
    </>
  ),
  [seo.slug]: (v) => (
    <>
      <Positions>
        <Intro service={v} />
      </Positions>
      <SeoWork />
      <SeoResult {...v.included} topic={v.topic} />
    </>
  ),
  [website.slug]: (v) => (
    <>
      <Visits>
        <Intro service={v} />
      </Visits>
      <WebsiteWork />
      <SiteMap {...v.included} topic={v.topic} />
    </>
  ),
  [financialSystem.slug]: (v) => (
    <>
      <Cash>
        <Intro service={v} />
      </Cash>
      <FinanceWork />
      <Accounts {...v.included} topic={v.topic} />
    </>
  ),
  [customErp.slug]: (v) => (
    <>
      <Records>
        <Intro service={v} />
      </Records>
      <ErpWork />
      <Trail {...v.included} topic={v.topic} />
    </>
  ),
};

/** The one template behind every service page (docs/templates/service.md). Words come from content/services/. */
export function ServicePage({ service: v }: { service: Service }) {
  const area = areas.find((a) => a.id === v.area)!;
  return (
    <>
      {drawn[v.slug]?.(v) ?? <Opening service={v} />}

      <section className="sec" aria-labelledby="plan-title">
        <div className="wrap">
          <h2 id="plan-title" className={s.h2}>
            {v.plan.h2}
          </h2>
          <ol className={s.plan}>
            {v.plan.steps.map(([you, get], i) => (
              <li key={stages[i]}>
                <h3>
                  <span className="num">{i + 1}</span>
                  {stages[i]}
                </h3>
                <dl>
                  <dt>What you do</dt>
                  <dd>{you}</dd>
                  <dt>What you receive</dt>
                  <dd>{get}</dd>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {v.proof && (
        <section className="sec" aria-labelledby="proof-title">
          <div className="wrap">
            <h2 id="proof-title" className={s.h2}>
              {v.proof.h2}
            </h2>
            <ul className={s.proof}>
              {v.proof.items.map(({ client, text }) => {
                const c = clients.find((x) => x.id === client)!;
                return (
                  <li key={client}>
                    <div>
                      <Image src={`/img/clients/colour/${c.id}.webp`} alt={"text" in c ? "" : c.name} width={c.w} height={c.ih} style={{ height: c.h, width: "auto" }} />
                      {"text" in c && <b>{c.name}</b>}
                    </div>
                    <p>{text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section className="sec" aria-labelledby="connect-title">
        <div className="wrap">
          <div className={s.connect}>
            <h2 id="connect-title">{v.connect.h2}</h2>
            <p className="muted">
              {v.connect.text} {v.name} is part of{" "}
              <Link className="tlink" href={`/how-we-work/#${area.id}`}>
                {area.name}
              </Link>
              , one of the four areas we work on.
            </p>
          </div>
          <ul className={s.related}>
            {v.connect.related.map((slug) => {
              const r = findService(slug)!;
              return (
                <li key={slug}>
                  <Link href={servicePath(slug)}>
                    <h3>{r.name}</h3>
                    <p>{r.line}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="questions-title">
        <div className={`wrap ${s.split}`}>
          <h2 id="questions-title">{v.questions.h2}</h2>
          <div className={s.questions}>
            {v.questions.items.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>
                  {q}
                  <Icon name="down" size={20} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Invite {...v.invite} topic={v.topic} />
    </>
  );
}
