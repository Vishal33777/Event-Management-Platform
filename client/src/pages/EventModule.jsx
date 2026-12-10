import { useState, useEffect } from "react";

import { Link, useParams, useNavigate } from "react-router-dom";

import api from "../services/api";

import toast from "react-hot-toast";
import {
  CalendarDays,
  CalendarCheck,
  Users,
  Plus,
  ArrowUpRight,
  Sparkles,
  UploadCloud,
  LoaderCircle,
  Search,
  CheckCircle2,
  Ticket,
} from "lucide-react";

const btn =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:shadow-lg hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed",
  panel =
    "min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 shadow-sm",
  inputStyle =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 disabled:opacity-60";

function PageHeader({ title, description, action }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-600">
          AddonEvent / Workspace
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {title}
        </h1>
        <p className="mt-2 text-sm text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  );
}
function Empty({ children }) {
  return (
    <div className="rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/40 py-10 px-4 text-center text-sm text-slate-500">
      <CalendarDays className="mx-auto mb-3 text-indigo-400" size={32} />
      {children}
    </div>
  );
}
function Status({ children }) {
  const color = ["published", "open", "active"].includes(children)
    ? "bg-emerald-50 text-emerald-700"
    : ["cancelled", "closed"].includes(children)
      ? "bg-rose-50 text-rose-700"
      : "bg-slate-100 text-slate-600";
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${color}`}
    >
      {children}
    </span>
  );
}
function EventCard({ event: e }) {
  const percent =
    e.capacity > 0
      ? Math.min(
          100,
          Math.max(0, ((e.registeredCount || 0) / e.capacity) * 100),
        )
      : 0;
  return (
    <Link
      to={"/dashboard/events/" + e._id}
      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-indigo-900 to-violet-600">
        {e.banner ? (
          <img
            src={e.banner}
            alt=""
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
        ) : (
          <CalendarDays
            size={48}
            className="absolute inset-0 m-auto text-white/60"
          />
        )}
        <div className="absolute right-3 top-3">
          <Status>{e.status}</Status>
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-bold text-lg text-slate-900 break-words">
            {e.name}
          </h3>
          <ArrowUpRight size={19} className="shrink-0 text-indigo-500" />
        </div>
        <p className="flex items-center gap-2 text-sm text-slate-500">
          <CalendarDays size={16} />
          {new Date(e.eventDate).toLocaleDateString()}
        </p>
        <div className="flex justify-between text-xs text-slate-500">
          <span>Registrations</span>
          <span>
            {e.registeredCount || 0}/{e.capacity}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-indigo-50">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </Link>
  );
}

const err = (e) => toast.error(e.response?.data?.message || e.message);

const types = [
  "text",
  "textarea",
  "email",
  "phone",
  "number",
  "dropdown",
  "radio",
  "checkbox",
  "date",
];

const labels = {
  name: "Event name",
  description: "Description",
  category: "Category",
  eventDate: "Event date",
  startTime: "Start time",
  endTime: "End time",
  venue: "Venue / online link",
  eventMode: "Event mode",
  organizer: "Organizer",
  contact: "Contact",
  banner: "Banner URL",
  logo: "Logo URL",
  capacity: "Maximum registrations",
  registrationStart: "Registration opens",
  registrationEnd: "Registration closes",
};

const initial = {
  name: "",
  description: "",
  category: "",
  eventDate: "",
  startTime: "",
  endTime: "",
  venue: "",
  eventMode: "offline",
  organizer: "",
  contact: "",
  banner: "",
  logo: "",
  capacity: 100,
  registrationStart: "",
  registrationEnd: "",
};

// Field
function Field({ label, children }) {
  return (
    <label className="block min-w-0 space-y-2">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      {children}
    </label>
  );
}

// Input
function Input({ value, onChange, ...props }) {
  return (
    <input
      className={inputStyle}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      {...props}
    />
  );
}

// Upload
function Upload({ onChange }) {
  const [busy, setBusy] = useState(false);
  return (
    <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-indigo-200 bg-indigo-50/50 p-4 text-sm font-medium text-indigo-600 hover:bg-indigo-50">
      {busy ? (
        <LoaderCircle className="animate-spin" size={22} />
      ) : (
        <UploadCloud size={22} />
      )}
      {busy ? "Uploading…" : "Upload image"}
      <input
        type="file"
        className="w-full text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-indigo-100 file:px-3 file:py-2 file:text-indigo-700"
        accept="image/png,image/jpeg,image/webp"
        disabled={busy}
        onChange={async (e) => {
          const file = e.target.files[0];
          if (!file) return;
          setBusy(true);
          try {
            const f = new FormData();
            f.append("image", file);
            const { data } = await api.post("/upload", f, {
              headers: { "Content-Type": "multipart/form-data" },
            });
            onChange(data.url);
          } catch (e) {
            err(e);
          } finally {
            setBusy(false);
          }
        }}
      />
    </label>
  );
}

// useLoad
function useLoad(path) {
  const [data, setData] = useState(null),
    [error, setError] = useState("");
  const reload = async () => {
    try {
      setError("");
      setData((await api.get(path)).data);
    } catch (e) {
      setError(e.response?.data?.message || e.message);
    }
  };
  useEffect(() => {
    setData(null);
    reload();
  }, [path]);
  return { data, error, reload, setData };
}

// Wait
function Wait({ error }) {
  return (
    <div
      role={error ? "alert" : "status"}
      className="flex min-h-[240px] items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600"
    >
      {!error && <LoaderCircle className="animate-spin text-indigo-600" />}
      {error || "Loading your workspace…"}
    </div>
  );
}

// Dashboard
export function Dashboard() {
  const { data, error } = useLoad("/events/dashboard");
  if (!data) return <Wait error={error} />;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const day = (e) => {
    const d = new Date(e.eventDate);
    d.setHours(0, 0, 0, 0);
    return d;
  };
  const stats = [
    ["Total events", data.total, CalendarDays, "bg-indigo-50 text-indigo-600"],
    [
      "Active events",
      data.active,
      CalendarCheck,
      "bg-emerald-50 text-emerald-600",
    ],
    ["Registrations", data.registrations, Users, "bg-sky-50 text-sky-600"],
  ];
  return (
    <div className="space-y-7">
      <PageHeader
        title="Dashboard"
        description="Monitor your events and registrations."
        action={
          <Link className={btn} to="/dashboard/events/new">
            <Plus size={18} /> Create event
          </Link>
        }
      />
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-700 to-violet-600 p-8 sm:p-10 text-white">
        <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full border-[40px] border-white/10" />
        <div className="relative">
          <p className="flex items-center gap-2 text-sm text-indigo-200">
            <Sparkles size={17} /> YOUR EVENT HUB
          </p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Make every event count.
          </h2>
          <p className="mt-3 max-w-lg text-indigo-100">
            Create memorable experiences and manage your entire event journey in
            one workspace.
          </p>
        </div>
      </section>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map(([label, value, Icon, color]) => (
          <div
            key={label}
            className={`${panel} transition hover:-translate-y-1 hover:shadow-lg`}
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}
            >
              <Icon size={24} />
            </div>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-4xl font-bold tracking-tight text-slate-900">
              {value}
            </p>
          </div>
        ))}
      </div>
      {[
        ["Upcoming events", data.events.filter((e) => day(e) >= today)],
        ["Past events", data.events.filter((e) => day(e) < today)],
      ].map(([title, items]) => (
        <section key={title} className={panel}>
          <h2 className="text-xl font-bold text-slate-900">{title}</h2>
          {items.length ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {items.map((e) => (
                <EventCard key={e._id} event={e} />
              ))}
            </div>
          ) : (
            <Empty>No events to display.</Empty>
          )}
        </section>
      ))}
      <section className={panel}>
        <h2 className="text-xl font-bold text-slate-900">
          Recent registrations
        </h2>
        {data.recent.length ? (
          data.recent.map((r) => (
            <div
              key={r._id}
              className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 p-3"
            >
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <Users size={18} />
              </div>
              <div className="min-w-0">
                <p className="break-all font-medium text-slate-800">
                  {r.email}
                </p>
                <p className="text-xs text-slate-500">{r.registrationId}</p>
              </div>
            </div>
          ))
        ) : (
          <Empty>No registrations yet.</Empty>
        )}
      </section>
    </div>
  );
}

export function Events() {
  const { data, error } = useLoad("/events");
  const [query, setQuery] = useState("");
  if (!data) return <Wait error={error} />;
  const items = data.filter((e) =>
    e.name.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="space-y-6">
      <PageHeader
        title="Your events"
        description="Create, organize and manage your events."
        action={
          <Link className={btn} to="/dashboard/events/new">
            <Plus size={18} /> Create event
          </Link>
        }
      />
      <div className="relative max-w-md">
        <Search size={18} className="absolute left-4 top-3.5 text-slate-400" />
        <input
          aria-label="Search events"
          className={inputStyle + " pl-11"}
          placeholder="Search events..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      {items.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((e) => (
            <EventCard key={e._id} event={e} />
          ))}
        </div>
      ) : (
        <Empty>No matching events.</Empty>
      )}
    </div>
  );
}

// EventForm
function EventForm({ event, onSave }) {
  const [v, setV] = useState(() => ({
    ...initial,
    ...Object.fromEntries(
      Object.keys(initial)
        .filter((k) => event?.[k] != null)
        .map((k) => [
          k,
          k === "eventDate"
            ? event[k].slice(0, 10)
            : k.startsWith("registration")
              ? new Date(
                  new Date(event[k]).getTime() -
                    new Date(event[k]).getTimezoneOffset() * 60000,
                )
                  .toISOString()
                  .slice(0, 16)
              : event[k],
        ]),
    ),
  }));
  const [busy, setBusy] = useState(false);
  const change = (k, x) => setV((a) => ({ ...a, [k]: x }));
  return (
    <form
      className={panel}
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        try {
          await onSave({
            ...v,
            registrationStart: new Date(v.registrationStart).toISOString(),
            registrationEnd: new Date(v.registrationEnd).toISOString(),
          });
        } catch (e) {
          err(e);
        } finally {
          setBusy(false);
        }
      }}
    >
      <div className="grid md:grid-cols-2 gap-4">
        {Object.entries(labels).map(([k, l]) => (
          <Field key={k} label={l}>
            {k === "eventMode" ? (
              <select
                className={inputStyle}
                value={v[k]}
                onChange={(e) => change(k, e.target.value)}
              >
                <option>offline</option>
                <option>online</option>
              </select>
            ) : (
              <Input
                value={v[k]}
                onChange={(x) => change(k, x)}
                required={[
                  "name",
                  "eventDate",
                  "capacity",
                  "registrationStart",
                  "registrationEnd",
                ].includes(k)}
                min={k === "capacity" ? 1 : undefined}
                type={
                  k === "capacity"
                    ? "number"
                    : k === "eventDate"
                      ? "date"
                      : k.startsWith("registration")
                        ? "datetime-local"
                        : k.endsWith("Time")
                          ? "time"
                          : "text"
                }
              />
            )}
            {["banner", "logo"].includes(k) && (
              <Upload onChange={(x) => change(k, x)} />
            )}
          </Field>
        ))}
      </div>
      <button disabled={busy} className={btn}>
        {busy ? "Saving…" : "Save event"}
      </button>
    </form>
  );
}

// CreateEvent
export function CreateEvent() {
  const nav = useNavigate();
  return (
    <>
      <PageHeader
        title="Create event"
        description="Add your event details, schedule and branding."
      />
      <EventForm
        onSave={async (v) => {
          const { data } = await api.post("/events", v);
          nav("/dashboard/events/" + data._id);
        }}
      />
    </>
  );
}

// LandingView
function LandingView({ event, landing }) {
  return (
    <div
      style={{ fontFamily: landing?.theme?.font || "Arial" }}
      className="space-y-5"
    >
      <header
        className="overflow-hidden rounded-3xl p-6 sm:p-10 text-white shadow-lg"
        style={{ background: landing?.theme?.primaryColor || "#4f46e5" }}
      >
        {event.banner && (
          <img
            alt="Event banner"
            className="w-full max-h-80 object-cover rounded-2xl mb-6"
            src={event.banner}
          />
        )}
        {event.logo && (
          <img
            alt="Event logo"
            className="mb-4 w-16 h-16 rounded-xl bg-white object-contain"
            src={event.logo}
          />
        )}
        <h1 className="text-3xl font-bold">{event.name}</h1>
        <p>{event.description}</p>
        <p>
          {new Date(event.eventDate).toLocaleDateString()} · {event.startTime}–
          {event.endTime} · {event.venue}
        </p>
      </header>
      {landing?.sections.map((s, i) => (
        <section className={panel} key={i}>
          <h2 className="text-xl font-bold">{s.title}</h2>
          <p className="whitespace-pre-wrap">{s.content}</p>
          {s.image && (
            <img
              alt=""
              className="max-h-80 w-full object-contain rounded-xl"
              src={s.image}
            />
          )}
        </section>
      ))}
    </div>
  );
}

// LandingEditor
function LandingEditor({ event, landing, save }) {
  const [v, setV] = useState(landing);
  const [preview, setPreview] = useState(false);
  const update = (i, k, x) =>
    setV((a) => ({
      ...a,
      sections: a.sections.map((s, j) => (i === j ? { ...s, [k]: x } : s)),
    }));
  const move = (i, d) =>
    setV((a) => {
      const sections = [...a.sections];
      [sections[i], sections[i + d]] = [sections[i + d], sections[i]];
      return { ...a, sections };
    });
  return (
    <div className={panel}>
      <button className={btn} onClick={() => setPreview(!preview)}>
        {preview ? "Edit" : "Preview"}
      </button>
      {preview ? (
        <LandingView event={event} landing={v} />
      ) : (
        <>
          <Field label="Primary color">
            <Input
              type="color"
              value={v.theme.primaryColor}
              onChange={(x) =>
                setV({ ...v, theme: { ...v.theme, primaryColor: x } })
              }
            />
          </Field>
          <Field label="Font">
            <select
              className={inputStyle}
              value={v.theme.font}
              onChange={(e) =>
                setV({ ...v, theme: { ...v.theme, font: e.target.value } })
              }
            >
              {["Arial", "Georgia", "Verdana", "serif", "sans-serif"].map(
                (f) => (
                  <option key={f}>{f}</option>
                ),
              )}
            </select>
          </Field>
          {v.sections.map((s, i) => (
            <div className={panel} key={i}>
              <Input value={s.title} onChange={(x) => update(i, "title", x)} />
              <textarea
                className={inputStyle}
                value={s.content}
                onChange={(e) => update(i, "content", e.target.value)}
              />
              <Input
                placeholder="Image URL"
                value={s.image}
                onChange={(x) => update(i, "image", x)}
              />
              <Upload onChange={(x) => update(i, "image", x)} />
              <div className="flex gap-4">
                <button
                  className="rounded-lg bg-slate-100 px-3 py-2 text-sm disabled:opacity-40"
                  disabled={!i}
                  onClick={() => move(i, -1)}
                >
                  ↑ Up
                </button>
                <button
                  className="rounded-lg bg-slate-100 px-3 py-2 text-sm disabled:opacity-40"
                  disabled={i === v.sections.length - 1}
                  onClick={() => move(i, 1)}
                >
                  ↓ Down
                </button>
                <button
                  onClick={() =>
                    setV({
                      ...v,
                      sections: v.sections.filter((_, j) => j !== i),
                    })
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <select
            className={inputStyle}
            value=""
            onChange={(e) =>
              setV({
                ...v,
                sections: [
                  ...v.sections,
                  {
                    title: e.target.value,
                    type: e.target.value,
                    content: "",
                    image: "",
                  },
                ],
              })
            }
          >
            <option value="" disabled>
              Add section
            </option>
            {[
              "About the Event",
              "Event Schedule",
              "Speakers / Guests",
              "Sponsors",
              "Venue Details",
              "FAQs",
              "Contact Information",
              "Highlights",
            ].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <button className={btn} onClick={() => save(v)}>
            Save landing page
          </button>
        </>
      )}
    </div>
  );
}

// FormEditor
function FormEditor({ form, save }) {
  const [fields, setFields] = useState(form.fields);
  const update = (i, k, v) =>
    setFields((a) => a.map((f, j) => (i === j ? { ...f, [k]: v } : f)));
  return (
    <div className={panel}>
      <p>Email is required for confirmation messages.</p>
      {fields.map((f, i) => (
        <div className={panel} key={i}>
          <Field label="Label">
            <Input value={f.label} onChange={(x) => update(i, "label", x)} />
          </Field>
          <Field label="Unique field key">
            <Input
              disabled={f.name === "email"}
              value={f.name}
              onChange={(x) => update(i, "name", x)}
            />
          </Field>
          <select
            className={inputStyle}
            disabled={f.name === "email"}
            value={f.type}
            onChange={(e) => update(i, "type", e.target.value)}
          >
            {types.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <label>
            <input
              type="checkbox"
              disabled={f.name === "email"}
              checked={f.required}
              onChange={(e) => update(i, "required", e.target.checked)}
            />{" "}
            Required
          </label>
          {["dropdown", "radio", "checkbox"].includes(f.type) && (
            <Field label="Options (comma separated)">
              <Input
                value={(f.options || []).join(",")}
                onChange={(x) => update(i, "options", x.split(","))}
              />
            </Field>
          )}
          <button
            disabled={f.name === "email"}
            onClick={() => setFields(fields.filter((_, j) => j !== i))}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        className={btn}
        onClick={() =>
          setFields([
            ...fields,
            {
              name: "field" + Date.now(),
              label: "New field",
              type: "text",
              required: false,
              options: [],
            },
          ])
        }
      >
        Add field
      </button>{" "}
      <button
        className={btn}
        onClick={() =>
          save({
            fields: fields.map((f) => ({
              ...f,
              options: (f.options || []).map((x) => x.trim()).filter(Boolean),
            })),
          })
        }
      >
        Save form
      </button>
    </div>
  );
}

// TicketRow
function TicketRow({ ticket, action, remove }) {
  const [name, setName] = useState(ticket.name),
    [quantity, setQuantity] = useState(ticket.quantity);
  return (
    <form
      className={panel}
      onSubmit={(e) => {
        e.preventDefault();
        action({ name, quantity });
      }}
    >
      <Input
        required
        value={name}
        onChange={setName}
        placeholder="Ticket name"
      />
      <Input
        required
        type="number"
        min="1"
        value={quantity}
        onChange={setQuantity}
      />
      <p>Registered: {ticket.registeredCount || 0}</p>
      <button className={btn}>Save ticket</button>{" "}
      {remove && (
        <button
          className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600"
          type="button"
          onClick={remove}
        >
          Delete
        </button>
      )}
    </form>
  );
}

// EditEvent
export function EditEvent() {
  const { id } = useParams(),
    nav = useNavigate();
  const { data, error, reload } = useLoad("/events/" + id);
  const [tab, setTab] = useState("Details");
  const [busy, setBusy] = useState(false);
  const act = async (method, path, body) => {
    if (busy) return;
    setBusy(true);
    try {
      await api[method]("/events/" + id + path, body);
      toast.success("Saved");
      await reload();
    } catch (e) {
      err(e);
    } finally {
      setBusy(false);
    }
  };
  if (!data) return <Wait error={error} />;
  const { event, landing, form, tickets } = data;
  return (
    <div className="space-y-4">
      <PageHeader
        title={event.name}
        description="Manage your event details, registration and publication."
      />
      <p>
        <Status>{event.status}</Status>{" "}
        <Status>{event.registrationStatus}</Status> · {event.registeredCount}/
        {event.capacity} registered
      </p>
      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-3">
        {[
          "Details",
          "Landing",
          "Form",
          "Tickets",
          "Participants",
          "Publish",
        ].map((t) => (
          <button
            key={t}
            className={
              tab === t
                ? btn
                : "rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
            }
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>
      {busy && <p>Saving…</p>}
      {tab === "Details" && (
        <EventForm event={event} onSave={(v) => act("put", "", v)} />
      )}
      {tab === "Landing" && (
        <LandingEditor
          event={event}
          landing={landing}
          save={(v) => act("put", "/landing", v)}
        />
      )}
      {tab === "Form" && (
        <FormEditor form={form} save={(v) => act("put", "/form", v)} />
      )}
      {tab === "Tickets" && (
        <>
          {tickets.map((t) => (
            <TicketRow
              key={t._id}
              ticket={t}
              action={(v) => act("put", "/tickets/" + t._id, v)}
              remove={() => act("delete", "/tickets/" + t._id)}
            />
          ))}
          <h2>Add category</h2>
          <TicketRow
            ticket={{ name: "", quantity: 100 }}
            action={(v) => act("post", "/tickets", v)}
          />
        </>
      )}
      {tab === "Participants" && (
        <Participants id={id} event={event} tickets={tickets} />
      )}
      {tab === "Publish" && (
        <div className={panel}>
          <Link target="_blank" to={"/event/" + event.slug}>
            {location.origin}/event/{event.slug}
          </Link>
          <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-3">
            {[
              ["Publish", { status: "published" }],
              ["Unpublish", { status: "draft" }],
              ["Close registrations", { registrationStatus: "closed" }],
              ["Open registrations", { registrationStatus: "open" }],
              ["Cancel event", { status: "cancelled" }],
            ].map(([l, v]) => (
              <button
                key={l}
                className={btn}
                onClick={() => act("patch", "/status", v)}
              >
                {l}
              </button>
            ))}
            <button
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-100"
              onClick={async () => {
                if (!confirm("Delete this event permanently?")) return;
                try {
                  await api.delete("/events/" + id);
                  nav("/dashboard/events");
                } catch (e) {
                  err(e);
                }
              }}
            >
              Delete event
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Participants
function Participants({ id, event, tickets }) {
  const { data, error } = useLoad("/events/" + id + "/participants");
  const [q, setQ] = useState(""),
    [ticket, setTicket] = useState(""),
    [date, setDate] = useState("");
  if (!data) return <Wait error={error} />;
  const rows = data.filter(
    (r) =>
      Object.values(r.participantData)
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()) &&
      (!ticket || r.ticketCategoryId?._id === ticket) &&
      (!date || r.createdAt.slice(0, 10) === date),
  );
  const csv = () => {
    const keys = [
      ...new Set(rows.flatMap((r) => Object.keys(r.participantData))),
    ];
    const cell = (v) =>
      '"' +
      String(v ?? "")
        .replace(/^[\s]*[=+@-]/, "'$&")
        .replace(/"/g, '""') +
      '"';
    const text = [
      ["Registration ID", "Ticket", "Date", ...keys],
      ...rows.map((r) => [
        r.registrationId,
        r.ticketCategoryId?.name,
        r.createdAt,
        ...keys.map((k) => r.participantData[k]),
      ]),
    ]
      .map((r) => r.map(cell).join(","))
      .join("\r\n");
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/csv;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "participants.csv";
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className={panel}>
      <p>
        Total: {event.registeredCount} · Remaining:{" "}
        {event.capacity - event.registeredCount}
      </p>
      {tickets.map((t) => (
        <p key={t._id}>
          {t.name}: {t.registeredCount}/{t.quantity}
        </p>
      ))}
      <Input placeholder="Search participants" value={q} onChange={setQ} />
      <select
        className={inputStyle}
        value={ticket}
        onChange={(e) => setTicket(e.target.value)}
      >
        <option value="">All tickets</option>
        {tickets.map((t) => (
          <option key={t._id} value={t._id}>
            {t.name}
          </option>
        ))}
      </select>
      <Input type="date" value={date} onChange={setDate} />
      <button className={btn} onClick={csv}>
        Export CSV
      </button>
      {rows.map((r) => (
        <details
          key={r._id}
          className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700"
        >
          <summary className="cursor-pointer font-semibold text-slate-900">
            {r.participantData.fullName || r.email} — {r.ticketCategoryId?.name}
          </summary>
          <p>{r.registrationId}</p>
          {Object.entries(r.participantData).map(([k, v]) => (
            <p key={k}>
              {k}: {String(v)}
            </p>
          ))}
        </details>
      ))}
      {!rows.length && <p>No participants found.</p>}
    </div>
  );
}

// PublicEvent
export function PublicEvent() {
  const { slug } = useParams();
  const { data, error } = useLoad("/events/public/" + slug);
  const [answers, setAnswers] = useState({}),
    [ticket, setTicket] = useState(""),
    [result, setResult] = useState(null),
    [busy, setBusy] = useState(false);
  if (!data) return <Wait error={error} />;
  const { event, landing, form, tickets } = data;
  const open =
    event.registrationStatus === "open" &&
    Date.now() >= new Date(event.registrationStart) &&
    Date.now() <= new Date(event.registrationEnd) &&
    event.registeredCount < event.capacity &&
    tickets.some((t) => t.registeredCount < t.quantity);
  const set = (k, v) => setAnswers((a) => ({ ...a, [k]: v }));
  return (
    <main className="mx-auto min-h-screen max-w-5xl space-y-8 px-4 py-8 sm:px-8">
      <LandingView event={event} landing={landing} />
      {result ? (
        <section className={panel}>
          <CheckCircle2 size={48} className="mx-auto text-emerald-500" />
          <h2 className="text-center text-2xl font-bold text-emerald-700">
            Registration confirmed!
          </h2>
          <p className="rounded-xl bg-emerald-50 p-4 text-center font-mono font-semibold text-emerald-800">
            {result.registrationId}
          </p>
          <p>
            {result.emailSent
              ? "Confirmation email sent."
              : "Save your registration ID; email was not sent."}
          </p>
        </section>
      ) : (
        <section className={panel}>
          <h2 className="flex items-center gap-3 text-2xl font-bold text-slate-900">
            <Ticket className="text-indigo-600" /> Free registration
          </h2>
          <p>{event.capacity - event.registeredCount} seats remaining</p>
          {!open ? (
            <p>Registration is closed.</p>
          ) : (
            <form
              className="space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  setResult(
                    (
                      await api.post("/events/public/" + slug + "/register", {
                        answers,
                        ticketCategoryId: ticket,
                      })
                    ).data,
                  );
                } catch (e) {
                  err(e);
                } finally {
                  setBusy(false);
                }
              }}
            >
              <Field label="Ticket">
                <select
                  required
                  className={inputStyle}
                  value={ticket}
                  onChange={(e) => setTicket(e.target.value)}
                >
                  <option value="">Select ticket</option>
                  {tickets.map((t) => (
                    <option
                      key={t._id}
                      value={t._id}
                      disabled={t.registeredCount >= t.quantity}
                    >
                      {t.name} ({t.quantity - t.registeredCount} left)
                    </option>
                  ))}
                </select>
              </Field>
              {form.fields.map((f) => (
                <Field key={f.name} label={f.label + (f.required ? " *" : "")}>
                  {f.type === "textarea" ? (
                    <textarea
                      required={f.required}
                      className={inputStyle}
                      value={answers[f.name] || ""}
                      onChange={(e) => set(f.name, e.target.value)}
                    />
                  ) : f.type === "dropdown" ? (
                    <select
                      required={f.required}
                      className={inputStyle}
                      value={answers[f.name] || ""}
                      onChange={(e) => set(f.name, e.target.value)}
                    >
                      <option value="">Choose</option>
                      {f.options.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  ) : ["radio", "checkbox"].includes(f.type) ? (
                    f.options.map((o) => (
                      <label className="block" key={o}>
                        <input
                          type={f.type}
                          name={f.name}
                          required={f.type === "radio" && f.required}
                          checked={
                            f.type === "radio"
                              ? answers[f.name] === o
                              : (answers[f.name] || []).includes(o)
                          }
                          onChange={(e) =>
                            set(
                              f.name,
                              f.type === "radio"
                                ? o
                                : e.target.checked
                                  ? [...(answers[f.name] || []), o]
                                  : (answers[f.name] || []).filter(
                                      (x) => x !== o,
                                    ),
                            )
                          }
                        />{" "}
                        {o}
                      </label>
                    ))
                  ) : (
                    <Input
                      required={f.required}
                      type={f.type === "phone" ? "tel" : f.type}
                      value={answers[f.name]}
                      onChange={(v) => set(f.name, v)}
                    />
                  )}
                </Field>
              ))}
              <button disabled={busy} className={btn}>
                {busy ? "Registering…" : "Register for free"}
              </button>
            </form>
          )}
        </section>
      )}
    </main>
  );
}
