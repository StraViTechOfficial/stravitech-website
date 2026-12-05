import { Icon, type IconName } from "./Icon";
import o from "./os.module.css";

/**
 * Everyday desktop tools for problem scenes: file explorer, mail, chat, spreadsheet, dialog.
 * Drawn to behave and read like the real thing, with no product names or logos.
 */
const on = (v?: boolean) => (v ? "" : undefined);

export type FileKind = "sheet" | "doc" | "pdf" | "pic" | "cad" | "folder";

export function FileIcon({ kind }: { kind: FileKind }) {
  if (kind === "folder")
    return (
      <svg className={o.fico} data-k={kind} viewBox="0 0 16 16" aria-hidden="true">
        <path d="M1.5 4a1 1 0 0 1 1-1h3.6l1.4 1.5h6a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1z" />
      </svg>
    );
  return (
    <svg className={o.fico} data-k={kind} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 1.5h6.5L13 5v9.5H3z" />
      <path className={o.ficoFold} d="M9.5 1.5V5H13z" />
      <text x="8" y="12" textAnchor="middle">
        {{ sheet: "X", doc: "W", pdf: "P", pic: "I", cad: "D" }[kind]}
      </text>
    </svg>
  );
}

function Controls() {
  return (
    <span className={o.controls}>
      <Icon name="minus" size={12} />
      <Icon name="square" size={11} />
      <Icon name="cross" size={12} />
    </span>
  );
}

const Tool = ({ icon, label, drop }: { icon: IconName; label?: string; drop?: boolean }) => (
  <span className={o.tool}>
    <Icon name={icon} size={14} />
    {label}
    {drop && <Icon name="down" size={10} />}
  </span>
);

/* ---------- file explorer ---------- */

export type FileRow = { name: string; kind: FileKind; date: string; type: string; size: string; cur?: string; sel?: boolean; bad?: boolean };

const tree: { icon: IconName | "folder-fill"; label: string; in?: boolean; gap?: boolean }[] = [
  { icon: "home", label: "Home" },
  { icon: "desktop", label: "Desktop", gap: true },
  { icon: "download", label: "Downloads" },
  { icon: "file", label: "Documents" },
  { icon: "desktop", label: "This PC", gap: true },
  { icon: "disk", label: "Local disk (C:)", in: true },
  { icon: "network", label: "Shared drive (Z:)", in: true },
];

export function Explorer({ path, query, searchIn, files, total, many, selected, children }: { path: string[]; query?: string; searchIn: string; files: FileRow[]; total: number; many?: boolean; selected?: number; children?: React.ReactNode }) {
  return (
    <div className={o.win}>
      <div className={o.titlebar}>
        <span className={o.tab}>
          <FileIcon kind="folder" />
          <span>{query ? `${query} - Search` : path[path.length - 1]}</span>
          <Icon name="cross" size={10} />
        </span>
        <Icon name="plus" size={12} />
        <Controls />
      </div>
      <div className={o.navbar}>
        <span className={o.navs}>
          <Icon name="back" size={14} />
          <Icon name="arrow" size={14} />
          <Icon name="up" size={14} />
          <Icon name="reload" size={13} />
        </span>
        <span className={o.address}>
          <Icon name="network" size={13} />
          {path.map((p) => (
            <span key={p}>
              <Icon name="right" size={9} />
              {p}
            </span>
          ))}
        </span>
        <span className={o.find} data-on={on(!!query)}>
          <span>{query || `Search ${searchIn}`}</span>
          <Icon name="search" size={13} />
        </span>
      </div>
      <div className={o.tools}>
        <Tool icon="plus" label="New" drop />
        <i />
        <Tool icon="cut" />
        <Tool icon="copy" />
        <Tool icon="paste" />
        <Tool icon="rename" />
        <Tool icon="share" />
        <Tool icon="trash" />
        <i />
        <Tool icon="sort" label="Sort" drop />
        <Tool icon="rows" label="View" drop />
        <Tool icon="dots" />
      </div>
      <div className={o.exBody}>
        <div className={o.tree}>
          {tree.map((t) => (
            <span key={t.label} data-in={on(t.in)} data-gap={on(t.gap)} data-on={on(t.label.startsWith("Shared"))}>
              <Icon name={t.icon as IconName} size={14} />
              {t.label}
            </span>
          ))}
          {["Accounts", "Confidential", "Drawings", "Quotations"].map((f) => (
            <span key={f} data-in="" data-deep="">
              <FileIcon kind="folder" />
              {f}
            </span>
          ))}
        </div>
        <div className={o.files}>
          <div className={o.fhead}>
            <span>Name</span>
            <span>Date modified</span>
            <span>Type</span>
            <span>Size</span>
          </div>
          {files.map((f) => (
            <div key={f.name} className={o.frow} data-cur={f.cur} data-on={on(f.sel)} data-bad={on(f.bad)}>
              <span>
                <FileIcon kind={f.kind} />
                {f.name}
              </span>
              <span>{f.date}</span>
              <span>{f.type}</span>
              <span>{f.size}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={o.statusbar}>
        <span data-bad={on(many)}>{total} items</span>
        {selected ? <span>{selected} item selected</span> : null}
      </div>
      {children}
    </div>
  );
}

/* ---------- mail ---------- */

export type MailItem = { from: string; subject: string; text: string; time: string; unread?: boolean; on?: boolean; bad?: boolean };

export function Mail({ folder, query, items, note, open, children }: { folder: "Inbox" | "Sent items"; query?: string; items: MailItem[]; note?: React.ReactNode; open: { subject: string; from: string; to: string; time: string; body: string[]; file?: string; flag?: React.ReactNode }; children?: React.ReactNode }) {
  const folders: [IconName, string, number?][] = [
    ["inbox", "Inbox", 12],
    ["rename", "Drafts", 3],
    ["send", "Sent items"],
    ["clock", "Snoozed"],
    ["trash", "Deleted items"],
    ["folder", "Archive"],
  ];
  return (
    <div className={o.win}>
      <div className={o.titlebar}>
        <span className={o.app}>
          <Icon name="mail" size={14} />
          Mail
        </span>
        <span className={o.mailFind} data-on={on(!!query)}>
          <Icon name="search" size={13} />
          <span>{query || "Search"}</span>
        </span>
        <Controls />
      </div>
      <div className={o.tools}>
        <span className={o.newMail}>
          <Icon name="mail" size={13} />
          New mail
        </span>
        <Tool icon="trash" label="Delete" />
        <Tool icon="folder" label="Archive" />
        <i />
        <Tool icon="reply" label="Reply" />
        <Tool icon="forward" label="Forward" />
        <i />
        <Tool icon="flag" />
        <Tool icon="dots" />
      </div>
      <div className={o.mailBody}>
        <div className={o.folders}>
          <b>
            <Icon name="down" size={10} />
            Folders
          </b>
          {folders.map(([icon, label, n]) => (
            <span key={label} data-on={on(label === folder)}>
              <Icon name={icon} size={14} />
              {label}
              {n && <em>{n}</em>}
            </span>
          ))}
          <b>
            <Icon name="down" size={10} />
            Groups
          </b>
          <span>
            <Icon name="users" size={14} />
            Purchase
          </span>
          <span>
            <Icon name="users" size={14} />
            Projects
          </span>
        </div>
        <div className={o.list}>
          <div className={o.listHead}>
            <b>{query ? "Results" : folder}</b>
            <Icon name="filter" size={13} />
          </div>
          {note}
          {items.map((m) => (
            <div key={m.subject} className={o.mail} data-on={on(m.on)} data-unread={on(m.unread)} data-bad={on(m.bad)}>
              <span>
                <b>{m.from}</b>
                <em>{m.time}</em>
              </span>
              <span>{m.subject}</span>
              <span>{m.text}</span>
            </div>
          ))}
        </div>
        <div className={o.read}>
          <div className={o.subject}>{open.subject}</div>
          <div className={o.sender}>
            <span className={o.face}>{open.from[0]}</span>
            <span>
              <b>{open.from}</b>
              <em>To: {open.to}</em>
            </span>
            <em>{open.time}</em>
          </div>
          {open.flag}
          {open.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {open.file && (
            <span className={o.attach}>
              <FileIcon kind="pdf" />
              {open.file}
            </span>
          )}
        </div>
      </div>
      {children}
    </div>
  );
}

/* A problem stated inside a tool, in red. */
export const Flag = ({ children }: { children: React.ReactNode }) => <span className={o.flag}>{children}</span>;

/* ---------- windows that lie on top ---------- */

/** `at` is [right, bottom, width, height] in px, so a window keeps its corner on every canvas width */
const place = (x: number, y: number, w: number, h: number) => ({ right: x, bottom: y, width: w, height: h });

export function Chat({ open, name, members, at, children }: { open: boolean; name: string; members: string; at: [number, number, number, number]; children: React.ReactNode }) {
  return (
    <div className={`${o.over} ${o.chat}`} data-open={on(open)} style={place(...at)}>
      <div className={o.chatBar}>
        <span className={o.face}>
          <Icon name="users" size={14} />
        </span>
        <span>
          <b>{name}</b>
          <em>{members}</em>
        </span>
        <Icon name="video" size={15} />
        <Icon name="phone" size={14} />
        <Icon name="search" size={14} />
      </div>
      <div className={o.thread}>{children}</div>
      <div className={o.type}>
        <Icon name="smile" size={15} />
        <Icon name="clip" size={15} />
        <span>Type a message</span>
        <Icon name="mic" size={15} />
      </div>
    </div>
  );
}

export const Day = ({ show, children }: { show: boolean; children: React.ReactNode }) => (
  <span className={o.day} data-show={on(show)}>
    {children}
  </span>
);

export function Bubble({ show, mine, from, time, read, call, children }: { show: boolean; mine?: boolean; from?: string; time: string; read?: boolean; call?: boolean; children: React.ReactNode }) {
  return (
    <div className={o.bubble} data-show={on(show)} data-mine={on(mine)}>
      {from && <b>{from}</b>}
      <p>
        {call && <Icon name="phone" size={13} />}
        {children}
        <em>
          {time}
          {mine && !call && (
            <span data-read={on(read)}>
              <Icon name="ticks" size={13} />
            </span>
          )}
        </em>
      </p>
    </div>
  );
}

export function Sheet({ open, name, at, rows, total, bad }: { open: boolean; name: string; at: [number, number, number, number]; rows: [string, string][]; total: string; bad?: boolean }) {
  return (
    <div className={`${o.over} ${o.sheet}`} data-open={on(open)} style={place(...at)}>
      <div className={o.sheetBar}>
        <FileIcon kind="sheet" />
        <span>{name}</span>
        <Controls />
      </div>
      <div className={o.formula}>
        <span>B{rows.length + 2}</span>
        <em>fx</em>=SUM(B2:B{rows.length + 1})
      </div>
      <div className={o.grid}>
        <i />
        <i>A</i>
        <i>B</i>
        <i>1</i>
        <b>Item</b>
        <b data-r="">Amount</b>
        {rows.map(([a, b], i) => (
          <span key={a} style={{ display: "contents" }}>
            <i>{i + 2}</i>
            <span>{a}</span>
            <span data-r="">{b}</span>
          </span>
        ))}
        <i>{rows.length + 2}</i>
        <b>Total</b>
        <b data-r="" data-cell="" data-bad={on(bad)}>
          {total}
        </b>
      </div>
    </div>
  );
}

export function Dialog({ open, title, at, children }: { open: boolean; title: string; at: [number, number, number, number]; children: React.ReactNode }) {
  return (
    <div className={`${o.over} ${o.dialog}`} data-open={on(open)} style={place(...at)}>
      <div className={o.dialogBar}>
        <b>{title}</b>
        <Icon name="cross" size={12} />
      </div>
      {children}
    </div>
  );
}

export function DialogRow({ show = true, icon, title, note, end, bad }: { show?: boolean; icon: IconName; title: string; note?: string; end?: string; bad?: boolean }) {
  return (
    <div className={o.drow} data-show={on(show)} data-bad={on(bad)}>
      <span className={o.face}>
        <Icon name={icon} size={14} />
      </span>
      <span>
        <b>{title}</b>
        {note && <em>{note}</em>}
      </span>
      {end && <em>{end}</em>}
    </div>
  );
}

export const DialogLabel = ({ children }: { children: React.ReactNode }) => <div className={o.dlabel}>{children}</div>;
