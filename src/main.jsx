import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronLeft,
  Clock3,
  FileText,
  GraduationCap,
  Home,
  LogOut,
  MessageCircle,
  Plus,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Wallet,
  X,
} from "lucide-react";
import "./style.css";

const accounts = {
  student: {
    title: "دانش‌آموز",
    username: "student",
    password: "student123",
    name: "آرمان رضایی",
    icon: GraduationCap,
  },
  counselor: {
    title: "مشاور",
    username: "counselor",
    password: "counselor123",
    name: "سارا محمدی",
    icon: BookOpen,
  },
  parent: {
    title: "والدین",
    username: "parent",
    password: "parent123",
    name: "مریم رضایی",
    icon: Users,
  },
  manager: {
    title: "مدیر مجموعه",
    username: "manager",
    password: "manager123",
    name: "نیلوفر فرهادی",
    icon: TrendingUp,
  },
  admin: {
    title: "مدیر کل",
    username: "admin",
    password: "admin123",
    name: "مدیر سامانه",
    icon: ShieldCheck,
  },
};
const seed = {
  plans: [
    {
      id: 1,
      title: "مرور دامنه و برد تابع",
      subject: "ریاضی",
      time: "۱۶:۳۰",
      minutes: 60,
      done: true,
    },
    {
      id: 2,
      title: "حل ۲۰ تست حرکت‌شناسی",
      subject: "فیزیک",
      time: "۱۸:۰۰",
      minutes: 45,
      done: false,
    },
    {
      id: 3,
      title: "مطالعه فصل سلول",
      subject: "زیست‌شناسی",
      time: "۲۰:۰۰",
      minutes: 50,
      done: false,
    },
  ],
  logs: [],
  exams: [
    {
      id: 1,
      title: "آزمون جامع دی",
      subject: "آزمون آزمایشی",
      score: "۷۸٪",
      date: "۲ دی",
    },
    {
      id: 2,
      title: "امتحان مدرسه",
      subject: "ریاضی",
      score: "۱۸/۲۰",
      date: "۲۸ آذر",
    },
  ],
  sessions: [
    {
      id: 1,
      title: "بررسی برنامه هفتگی",
      date: "شنبه ۱۰ دی",
      time: "۱۸:۰۰",
      status: "تأییدشده",
    },
  ],
  messages: [
    {
      id: 1,
      from: "مشاور",
      text: "آرمان عزیز، این هفته روی تمرین تابع و مرور فیزیک تمرکز کنیم.",
      date: "امروز",
    },
  ],
};
const people = [
  {
    name: "آرمان رضایی",
    grade: "یازدهم ریاضی",
    note: "گزارش امروز ثبت شده",
    status: "فعال",
  },
  {
    name: "نرگس احمدی",
    grade: "دوازدهم تجربی",
    note: "نیازمند بررسی آزمون",
    status: "پیگیری",
  },
  {
    name: "پارسا کریمی",
    grade: "دهم انسانی",
    note: "برنامه هفته منتشر شد",
    status: "فعال",
  },
  {
    name: "رها محمدی",
    grade: "یازدهم تجربی",
    note: "جلسه فردا",
    status: "فعال",
  },
];
const menus = {
  student: [
    ["home", "خانه", Home],
    ["plan", "برنامه", CalendarDays],
    ["logs", "مطالعه", TrendingUp],
    ["exams", "آزمون", FileText],
    ["more", "بیشتر", Users],
  ],
  counselor: [
    ["home", "خانه", Home],
    ["students", "دانش‌آموزان", Users],
    ["plan", "برنامه", CalendarDays],
    ["sessions", "جلسات", Clock3],
    ["more", "بیشتر", Users],
  ],
  parent: [
    ["home", "خانه", Home],
    ["plan", "برنامه", CalendarDays],
    ["logs", "گزارش", TrendingUp],
    ["exams", "آزمون", FileText],
    ["more", "بیشتر", Users],
  ],
  manager: [
    ["home", "خانه", Home],
    ["students", "دانش‌آموزان", Users],
    ["reports", "گزارش", TrendingUp],
    ["finance", "مالی", Wallet],
    ["more", "بیشتر", Users],
  ],
  admin: [
    ["home", "خانه", Home],
    ["students", "کاربران", Users],
    ["reports", "گزارش", TrendingUp],
    ["finance", "مالی", Wallet],
    ["more", "بیشتر", Users],
  ],
};
function readData() {
  try {
    return { ...seed, ...JSON.parse(localStorage.getItem("edu-demo") || "{}") };
  } catch {
    return seed;
  }
}
function Badge({ icon: Icon }) {
  return (
    <span className="icon-badge">
      <Icon size={20} strokeWidth={1.8} />
    </span>
  );
}
function Head({ title, action, onClick }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {action && (
        <button onClick={onClick}>
          {action}
          <ChevronLeft size={16} />
        </button>
      )}
    </div>
  );
}
function Row({ icon, title, detail, end, onClick }) {
  return (
    <button className="item-row" onClick={onClick}>
      <Badge icon={icon} />
      <span className="item-body">
        <strong>{title}</strong>
        <small>{detail}</small>
      </span>
      <span className="item-end">{end || <ChevronLeft size={18} />}</span>
    </button>
  );
}
function Metric({ value, label, icon: Icon }) {
  return (
    <div className="metric-card">
      <Icon size={19} />
      <strong className="stat-number">{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function App() {
  const [screen, setScreen] = useState("landing");
  const [role, setRole] = useState("student");
  const [tab, setTab] = useState("home");
  const [username, setUsername] = useState("student");
  const [password, setPassword] = useState("student123");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [data, setData] = useState(readData);
  const [text, setText] = useState("");
  const [minutes, setMinutes] = useState("45");
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState("");
  const [selectedPerson, setSelectedPerson] = useState(people[0]);
  useEffect(
    () => localStorage.setItem("edu-demo", JSON.stringify(data)),
    [data],
  );
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 3500);
    return () => clearTimeout(timer);
  }, [notice]);
  const account = accounts[role];
  const complete = data.plans.filter((item) => item.done).length;
  const totalMinutes = data.logs.reduce(
    (sum, item) => sum + Number(item.minutes || 0),
    0,
  );
  const planPercent = data.plans.length
    ? Math.round((complete / data.plans.length) * 100)
    : 0;
  const changeRole = (nextRole) => {
    setRole(nextRole);
    setUsername(accounts[nextRole].username);
    setPassword(accounts[nextRole].password);
    setError("");
  };
  const login = (event) => {
    event.preventDefault();
    if (username.trim() !== account.username || password !== account.password) {
      setError("نام کاربری یا رمز عبور درست نیست.");
      return;
    }
    setError("");
    setTab("home");
    setScreen("app");
  };
  const navigate = (nextTab) => {
    setTab(nextTab);
    setText("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const togglePlan = (id) => {
    setData((current) => ({
      ...current,
      plans: current.plans.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    }));
    setNotice("وضعیت فعالیت به‌روز شد.");
  };
  const addPlan = (event) => {
    event.preventDefault();
    if (!text.trim()) {
      setError("عنوان فعالیت را وارد کنید.");
      return;
    }
    setData((current) => ({
      ...current,
      plans: [
        ...current.plans,
        {
          id: Date.now(),
          title: text.trim(),
          subject: "برنامه مشاور",
          time: "۱۷:۰۰",
          minutes: 45,
          done: false,
        },
      ],
    }));
    setText("");
    setError("");
    setModal("");
    setNotice("فعالیت به برنامه اضافه شد.");
  };
  const addLog = (event) => {
    event.preventDefault();
    if (!text.trim() || !Number(minutes) || Number(minutes) < 1) {
      setError("درس و مدت مطالعه معتبر را وارد کنید.");
      return;
    }
    setData((current) => ({
      ...current,
      logs: [
        ...current.logs,
        {
          id: Date.now(),
          title: text.trim(),
          minutes: Number(minutes),
          date: new Date().toLocaleDateString("fa-IR"),
        },
      ],
    }));
    setText("");
    setError("");
    setModal("");
    setNotice("مطالعه ثبت شد.");
  };
  const addMessage = (event) => {
    event.preventDefault();
    if (!text.trim()) {
      setError("متن پیام را وارد کنید.");
      return;
    }
    setData((current) => ({
      ...current,
      messages: [
        ...current.messages,
        { id: Date.now(), from: "شما", text: text.trim(), date: "اکنون" },
      ],
    }));
    setText("");
    setError("");
    setNotice("پیام در این دمو ثبت شد.");
  };
  const titleMap = {
    home: "خانه",
    plan: "برنامه درسی",
    logs: "گزارش مطالعه",
    exams: "آزمون‌ها",
    more: "امکانات بیشتر",
    students: "دانش‌آموزان",
    sessions: "جلسات مشاوره",
    reports: "گزارش‌ها",
    finance: "امور مالی",
    messages: "پیام‌ها",
    assessments: "ارزیابی‌ها",
    profile: "پرونده تحصیلی",
    followups: "پیگیری‌های امروز",
    counselors: "مشاوران مجموعه",
    organizations: "مجموعه‌ها",
    support: "پشتیبانی",
  };

  if (screen === "landing")
    return (
      <div className="landing-page">
        <header className="landing-top">
          <span className="brand">
            <Badge icon={GraduationCap} />
            راه‌آبی
          </span>
          <button onClick={() => setScreen("login")}>
            ورود <ArrowLeft size={17} />
          </button>
        </header>
        <main>
          <section className="landing-hero">
            <span className="eyebrow">همراه مسیر رشد</span>
            <h1>
              هر روز یک قدم
              <br />
              <span>نزدیک‌تر به هدف.</span>
            </h1>
            <p>
              برنامه‌ای که با زندگی دانش‌آموز هماهنگ می‌شود، عملکرد را می‌بیند و
              با همراهی مشاور بهتر می‌شود.
            </p>
            <div className="hero-actions">
              <button
                className="primary-button"
                onClick={() => setScreen("login")}
              >
                ورود به نسخه نمایشی <ArrowLeft size={18} />
              </button>
              <button
                className="secondary-button"
                onClick={() =>
                  document
                    .getElementById("features")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                آشنایی با سامانه
              </button>
            </div>
            <div className="hero-preview">
              <div className="preview-head">
                <div>
                  <small>پنجشنبه، ۵ دی</small>
                  <strong>برنامه امروز</strong>
                </div>
                <span className="pill">
                  {complete} از {data.plans.length} انجام شده
                </span>
              </div>
              <div className="preview-line">
                <Check size={16} />
                <span>مرور دامنه و برد تابع</span>
                <small>۶۰ دقیقه</small>
              </div>
              <div className="preview-line">
                <Clock3 size={16} />
                <span>تست حرکت‌شناسی</span>
                <small>۴۵ دقیقه</small>
              </div>
              <div className="preview-foot">
                <span>روند این هفته</span>
                <div className="mini-bars">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <strong>{planPercent}٪</strong>
              </div>
            </div>
          </section>
          <section id="features" className="landing-section">
            <span className="eyebrow">برای یک مسیر منظم</span>
            <h2>از برنامه تا پیشرفت، همه‌چیز به هم وصل است.</h2>
            <div className="landing-features">
              {[
                [
                  CalendarDays,
                  "برنامه شخصی",
                  "هر روز بدانید چه چیزی، چه زمانی و چرا در برنامه است.",
                ],
                [
                  TrendingUp,
                  "پیشرفت قابل مشاهده",
                  "ساعت مطالعه و نتایج آزمون را در کنار هدف ببینید.",
                ],
                [
                  MessageCircle,
                  "همراهی مشاور",
                  "بازخورد و تصمیم‌های هفته بعد را در یک مسیر دنبال کنید.",
                ],
                [
                  Users,
                  "آرامش خانواده",
                  "والدین تصویری روشن از مسیر تحصیلی فرزند داشته باشند.",
                ],
              ].map(([Icon, title, detail]) => (
                <article className="landing-feature" key={title}>
                  <Badge icon={Icon} />
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="landing-cta">
            <span className="eyebrow">راه‌آبی برای همه همراهان</span>
            <h2>یک مسیر، چند همراه</h2>
            <p>دموی دانش‌آموز، مشاور، والدین و مدیریت را با موبایل ببینید.</p>
            <button
              className="primary-button gold"
              onClick={() => setScreen("login")}
            >
              مشاهده پنل‌ها <ArrowLeft size={18} />
            </button>
          </section>
        </main>
        <footer className="landing-footer">راه‌آبی · همراه مسیر تحصیلی</footer>
      </div>
    );

  if (screen === "login")
    return (
      <div className="auth-page">
        <button
          className="back-button"
          onClick={() => setScreen("landing")}
          aria-label="بازگشت"
        >
          <ArrowRight size={20} />
        </button>
        <div className="auth-intro">
          <span className="auth-logo">
            <GraduationCap size={30} />
          </span>
          <span className="eyebrow">نسخه نمایشی راه‌آبی</span>
          <h1>خوش برگشتید</h1>
          <p>برای دیدن تجربه هر پنل، نقش خود را انتخاب کنید.</p>
        </div>
        <div className="role-grid">
          {Object.entries(accounts).map(([key, item]) => {
            const Icon = item.icon;
            return (
              <button
                key={key}
                className={`role-option ${role === key ? "selected" : ""}`}
                onClick={() => changeRole(key)}
              >
                <Icon size={20} />
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>
        <form className="auth-form" onSubmit={login}>
          <label className="field">
            نام کاربری
            <input
              dir="ltr"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
            />
          </label>
          <label className="field">
            رمز عبور
            <input
              dir="ltr"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
          </label>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="primary-button" type="submit">
            ورود به پنل <ArrowLeft size={18} />
          </button>
          <p className="auth-note">
            اطلاعات ورود دمو با انتخاب نقش در فرم قرار می‌گیرد.
          </p>
        </form>
      </div>
    );

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-kicker">
          راه‌آبی <span>/</span> {account.title} <span>· دمو</span>
        </div>
        <div className="topbar-main">
          <div>
            <h1>
              {tab === "home"
                ? `سلام، ${account.name.split(" ")[0]}`
                : titleMap[tab]}
            </h1>
            <p>
              {tab === "home"
                ? "امروز را از همین‌جا شروع کنیم."
                : "همراه شما در مسیر پیشرفت"}
            </p>
          </div>
          <button
            className="topbar-action"
            aria-label="پیام‌ها"
            onClick={() => navigate("messages")}
          >
            <Bell size={20} />
          </button>
        </div>
      </header>
      <main className="page">
        {tab === "home" && (
          <>
            <section className="hero-panel">
              <span className="eyebrow">
                {role === "student"
                  ? "پنجشنبه · برنامه امروز"
                  : role === "parent"
                    ? "وضعیت آرمان"
                    : "نمای کلی امروز"}
              </span>
              <h2>
                {role === "student"
                  ? "قدم‌های امروزت را ببین"
                  : role === "parent"
                    ? "پیشرفت، قدم‌به‌قدم"
                    : role === "counselor"
                      ? "هر دانش‌آموز، یک مسیر"
                      : "همه‌چیز زیر نظر شماست"}
              </h2>
              <p>
                {role === "student"
                  ? `${data.plans.length - complete} فعالیت در انتظار انجام است. از یکی شروع کن.`
                  : role === "parent"
                    ? "برنامه و گزارش‌های آرمان در یک نگاه آماده است."
                    : role === "counselor"
                      ? "گزارش‌های تازه و برنامه‌های در انتظار را بررسی کنید."
                      : "وضعیت مجموعه و خدمات را یک‌جا دنبال کنید."}
              </p>
              <button
                onClick={() =>
                  navigate(
                    role === "student" || role === "parent"
                      ? "plan"
                      : role === "counselor"
                        ? "students"
                        : "reports",
                  )
                }
              >
                مشاهده جزئیات <ArrowLeft size={16} />
              </button>
            </section>
            <div className="metric-grid">
              <Metric
                value={`${complete}/${data.plans.length}`}
                label="فعالیت انجام‌شده"
                icon={Check}
              />
              <Metric
                value={
                  role === "student"
                    ? `${totalMinutes} دقیقه`
                    : role === "counselor"
                      ? "۴ نفر"
                      : `${planPercent}٪`
                }
                label={
                  role === "student"
                    ? "مطالعه ثبت‌شده"
                    : role === "counselor"
                      ? "دانش‌آموز فعال"
                      : "روند پیشرفت"
                }
                icon={TrendingUp}
              />
            </div>
            {role === "student" || role === "parent" ? (
              <>
                <Head
                  title="برنامه امروز"
                  action="همه برنامه"
                  onClick={() => navigate("plan")}
                />
                <div className="surface-card">
                  {data.plans.slice(0, 3).map((item) => (
                    <Row
                      key={item.id}
                      icon={BookOpen}
                      title={item.title}
                      detail={`${item.subject} · ${item.minutes} دقیقه`}
                      end={
                        <span className={`pill ${item.done ? "success" : ""}`}>
                          {item.done ? "انجام‌شده" : item.time}
                        </span>
                      }
                      onClick={() => navigate("plan")}
                    />
                  ))}
                </div>
                <Head title="در مسیر شما" />
                <div className="surface-card">
                  <Row
                    icon={CalendarDays}
                    title="جلسه بررسی هفتگی"
                    detail="شنبه ۱۰ دی · ساعت ۱۸:۰۰"
                    onClick={() => navigate("sessions")}
                  />
                  <Row
                    icon={FileText}
                    title="آزمون جامع دی"
                    detail="آخرین کارنامه منتشرشده"
                    end={<strong>۷۸٪</strong>}
                    onClick={() => navigate("exams")}
                  />
                </div>
              </>
            ) : (
              <>
                <Head
                  title={
                    role === "counselor" ? "نیازمند توجه شما" : "وضعیت مجموعه"
                  }
                  action="مشاهده همه"
                  onClick={() => navigate("students")}
                />
                <div className="surface-card">
                  {people.slice(0, 3).map((person) => (
                    <Row
                      key={person.name}
                      icon={GraduationCap}
                      title={person.name}
                      detail={person.note}
                      end={
                        <span
                          className={`pill ${person.status === "پیگیری" ? "warning" : "success"}`}
                        >
                          {person.status}
                        </span>
                      }
                      onClick={() => {
                        setSelectedPerson(person);
                        navigate("profile");
                      }}
                    />
                  ))}
                </div>
                <Head title="جلسه پیش‌رو" />
                <div className="surface-card">
                  <Row
                    icon={CalendarDays}
                    title="بررسی برنامه هفتگی"
                    detail="شنبه ۱۰ دی · ساعت ۱۸:۰۰"
                    onClick={() => navigate("sessions")}
                  />
                </div>
              </>
            )}
          </>
        )}
        {tab === "plan" && (
          <>
            <div className="page-intro">
              <span className="eyebrow">هفته اول دی</span>
              <h2>برنامه هفتگی</h2>
              <p>هر فعالیت، یک قدم در مسیر هدف.</p>
            </div>
            <div className="progress-track">
              <span
                style={{
                  width: `${data.plans.length ? (complete / data.plans.length) * 100 : 0}%`,
                }}
              />
            </div>
            <p className="progress-caption">
              {complete} فعالیت از {data.plans.length} فعالیت انجام شده
            </p>
            <div className="plan-list">
              {data.plans.map((item) => (
                <article className="surface-card plan-card" key={item.id}>
                  <div className="plan-card-top">
                    <span className="pill">{item.subject}</span>
                    <span>{item.time}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>
                    <Clock3 size={15} /> {item.minutes} دقیقه مطالعه
                  </p>
                  {role === "student" && (
                    <button
                      className={`plan-check ${item.done ? "checked" : ""}`}
                      onClick={() => togglePlan(item.id)}
                    >
                      <Check size={17} />
                      {item.done ? "انجام شده" : "ثبت انجام فعالیت"}
                    </button>
                  )}
                </article>
              ))}
            </div>
            {role === "counselor" && (
              <button
                className="primary-button full"
                onClick={() => setModal("plan")}
              >
                <Plus size={19} /> افزودن فعالیت
              </button>
            )}
          </>
        )}
        {tab === "logs" && (
          <>
            <div className="page-intro">
              <span className="eyebrow">دفتر مطالعه</span>
              <h2>روند مطالعه</h2>
              <p>زمانی که برای هدف‌هایت گذاشتی، اینجا دیده می‌شود.</p>
            </div>
            <div className="metric-grid">
              <Metric
                value={`${totalMinutes} دقیقه`}
                label="مطالعه ثبت‌شده"
                icon={Clock3}
              />
              <Metric
                value={`${complete}/${data.plans.length}`}
                label="اجرای برنامه"
                icon={Target}
              />
            </div>
            <Head title="گزارش‌های ثبت‌شده" />
            {data.logs.length ? (
              <div className="surface-card">
                {[...data.logs].reverse().map((log) => (
                  <Row
                    key={log.id}
                    icon={BookOpen}
                    title={log.title}
                    detail={log.date}
                    end={<strong>{log.minutes} دقیقه</strong>}
                  />
                ))}
              </div>
            ) : (
              <div className="surface-card empty-state">
                <Badge icon={BookOpen} />
                <h3>هنوز مطالعه‌ای ثبت نشده</h3>
                <p>با ثبت اولین فعالیت، گزارش پیشرفتت شکل می‌گیرد.</p>
              </div>
            )}
            {role === "student" && (
              <button
                className="primary-button full"
                onClick={() => setModal("log")}
              >
                <Plus size={19} /> ثبت مطالعه
              </button>
            )}
          </>
        )}
        {tab === "exams" && (
          <>
            <div className="page-intro">
              <span className="eyebrow">کارنامه و تحلیل</span>
              <h2>آزمون‌های من</h2>
              <p>نتیجه‌ها را ببین و قدم بعدی را انتخاب کن.</p>
            </div>
            <div className="surface-card insight-card">
              <span className="eyebrow">نگاه مشاور</span>
              <h3>ریاضی در مسیر رشد است</h3>
              <p>
                برای آزمون بعدی، مرور حرکت‌شناسی و تمرین تست‌های زمان‌دار
                پیشنهاد شده است.
              </p>
            </div>
            <Head title="آخرین کارنامه‌ها" />
            {data.exams.map((exam) => (
              <div
                className="surface-card exam-card"
                key={exam.id || exam.title}
              >
                <div>
                  <span className="pill">{exam.subject}</span>
                  <h3>{exam.title}</h3>
                  <small>{exam.date || "ثبت‌شده"}</small>
                </div>
                <strong className="exam-score">{exam.score}</strong>
              </div>
            ))}
          </>
        )}
        {tab === "students" && (
          <>
            <div className="page-intro">
              <span className="eyebrow">پرونده‌ها</span>
              <h2>
                {role === "counselor" ? "دانش‌آموزان من" : "کاربران مجموعه"}
              </h2>
              <p>وضعیت هر دانش‌آموز را دنبال کنید.</p>
            </div>
            <div className="search-box">
              <Search size={18} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="نام یا پایه را جست‌وجو کنید"
              />
            </div>
            <div className="surface-card">
              {people
                .filter(
                  (item) =>
                    item.name.includes(query) || item.grade.includes(query),
                )
                .map((person) => (
                  <Row
                    key={person.name}
                    icon={GraduationCap}
                    title={person.name}
                    detail={`${person.grade} · ${person.note}`}
                    end={
                      <span
                        className={`pill ${person.status === "پیگیری" ? "warning" : "success"}`}
                      >
                        {person.status}
                      </span>
                    }
                    onClick={() => {
                      setSelectedPerson(person);
                      navigate("profile");
                    }}
                  />
                ))}
            </div>
          </>
        )}
        {tab === "profile" && (
          <>
            <button
              className="inline-back"
              onClick={() => navigate("students")}
            >
              <ArrowRight size={17} /> بازگشت
            </button>
            <div className="surface-card profile-head">
              <Badge icon={GraduationCap} />
              <h2>{selectedPerson.name}</h2>
              <p>{selectedPerson.grade} · مشاور سارا محمدی</p>
              <span className="pill success">{selectedPerson.status}</span>
            </div>
            <Head title="وضعیت پرونده" />
            <div className="metric-grid">
              <Metric
                value={`${planPercent}٪`}
                label="اجرای برنامه"
                icon={Target}
              />
              <Metric value="۷۸٪" label="آزمون اخیر" icon={FileText} />
            </div>
            <div className="surface-card">
              <Row
                icon={CalendarDays}
                title="برنامه درسی"
                detail="فعالیت‌های هفتگی"
                onClick={() => navigate("plan")}
              />
              <Row
                icon={TrendingUp}
                title="گزارش مطالعه"
                detail="روند و سوابق"
                onClick={() => navigate("logs")}
              />
              <Row
                icon={FileText}
                title="آزمون‌ها"
                detail="کارنامه و تحلیل"
                onClick={() => navigate("exams")}
              />
            </div>
          </>
        )}
        {tab === "sessions" && (
          <>
            <div className="page-intro">
              <span className="eyebrow">تقویم مشاوره</span>
              <h2>جلسات پیش‌رو</h2>
              <p>قرارهای بعدی را اینجا دنبال کنید.</p>
            </div>
            {data.sessions.map((session) => (
              <div
                className="surface-card session-card"
                key={session.id || session.title}
              >
                <Badge icon={CalendarDays} />
                <div>
                  <h3>{session.title}</h3>
                  <p>
                    {session.date} · ساعت {session.time}
                  </p>
                  <span className="pill success">{session.status}</span>
                </div>
              </div>
            ))}
          </>
        )}
        {tab === "reports" && (
          <>
            <div className="page-intro">
              <span className="eyebrow">نمای مدیریتی</span>
              <h2>گزارش مجموعه</h2>
              <p>عملکرد خدمات آموزشی در یک نگاه.</p>
            </div>
            <div className="metric-grid">
              <Metric value="۲۴" label="دانش‌آموز فعال" icon={Users} />
              <Metric value="۵" label="مشاور فعال" icon={BookOpen} />
              <Metric value="۱۸" label="جلسه این ماه" icon={CalendarDays} />
              <Metric
                value={`${planPercent}٪`}
                label="اجرای برنامه"
                icon={TrendingUp}
              />
            </div>
            <div className="surface-card insight-card">
              <h3>خلاصه این هفته</h3>
              <p>
                گزارش ۱۸ دانش‌آموز ثبت شده و ۳ پرونده نیازمند پیگیری مشاور است.
              </p>
            </div>
          </>
        )}
        {tab === "finance" && (
          <>
            <div className="page-intro">
              <span className="eyebrow">اشتراک و پرداخت</span>
              <h2>امور مالی</h2>
              <p>وضعیت خدمات و فاکتورهای نمایشی.</p>
            </div>
            <div className="surface-card subscription-card">
              <span className="pill success">اشتراک فعال</span>
              <h2>بسته سازمانی</h2>
              <p>۲۴ دانش‌آموز · ۵ مشاور</p>
              <small>اعتبار تا پایان اسفند</small>
            </div>
            <Head title="فاکتورها" />
            <div className="surface-card">
              <Row
                icon={Wallet}
                title="فاکتور دوره جاری"
                detail="پرداخت‌شده"
                end={<strong>۴٬۸۰۰٬۰۰۰ تومان</strong>}
              />
            </div>
          </>
        )}
        {tab === "messages" && (
          <>
            <div className="page-intro">
              <span className="eyebrow">ارتباطات</span>
              <h2>
                {role === "counselor"
                  ? "پیام‌های دانش‌آموزان"
                  : role === "manager" || role === "admin"
                    ? "پیام‌های مجموعه"
                    : "گفت‌وگو با مشاور"}
              </h2>
              <p>پیام‌های این نسخه روی همین مرورگر ذخیره می‌شوند.</p>
            </div>
            <div className="surface-card conversation">
              {data.messages.map((item, index) => (
                <div
                  key={item.id || index}
                  className={`message-bubble ${item.from === "شما" || typeof item === "string" ? "own" : ""}`}
                >
                  <small>{typeof item === "string" ? "شما" : item.from}</small>
                  <p>{typeof item === "string" ? item : item.text}</p>
                </div>
              ))}
            </div>
            <form className="message-form" onSubmit={addMessage}>
              <input
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="پیام خود را بنویسید"
                aria-label="متن پیام"
              />
              <button aria-label="ارسال پیام">
                <ArrowLeft size={20} />
              </button>
            </form>
            {error && <p className="form-error">{error}</p>}
          </>
        )}
        {tab === "followups" && (
          <>
            <button className="inline-back" onClick={() => navigate("more")}>
              <ArrowRight size={17} /> بازگشت
            </button>
            <div className="page-intro">
              <span className="eyebrow">میز کار مشاور</span>
              <h2>پیگیری‌های امروز</h2>
              <p>مواردی که به تصمیم شما نیاز دارند.</p>
            </div>
            <div className="surface-card">
              <Row
                icon={FileText}
                title="بررسی کارنامه نرگس"
                detail="آزمون جامع · نیازمند تحلیل"
                end={<span className="pill warning">پیگیری</span>}
                onClick={() => navigate("exams")}
              />
              <Row
                icon={CalendarDays}
                title="انتشار برنامه آرمان"
                detail="برنامه هفته آینده"
                onClick={() => navigate("plan")}
              />
              <Row
                icon={MessageCircle}
                title="پیام تازه خانواده کریمی"
                detail="در انتظار پاسخ"
                onClick={() => navigate("messages")}
              />
            </div>
          </>
        )}
        {tab === "counselors" && (
          <>
            <button className="inline-back" onClick={() => navigate("more")}>
              <ArrowRight size={17} /> بازگشت
            </button>
            <div className="page-intro">
              <span className="eyebrow">تیم مجموعه</span>
              <h2>مشاوران</h2>
              <p>ظرفیت و وضعیت تیم مشاوره.</p>
            </div>
            <div className="surface-card">
              <Row
                icon={BookOpen}
                title="سارا محمدی"
                detail="۱۲ دانش‌آموز · ۳ ظرفیت آزاد"
                end={<span className="pill success">فعال</span>}
              />
              <Row
                icon={BookOpen}
                title="علی رستمی"
                detail="۸ دانش‌آموز · ۷ ظرفیت آزاد"
                end={<span className="pill success">فعال</span>}
              />
              <Row
                icon={BookOpen}
                title="نگار احمدی"
                detail="۴ دانش‌آموز · ۶ ظرفیت آزاد"
                end={<span className="pill success">فعال</span>}
              />
            </div>
          </>
        )}
        {tab === "organizations" && (
          <>
            <button className="inline-back" onClick={() => navigate("more")}>
              <ArrowRight size={17} /> بازگشت
            </button>
            <div className="page-intro">
              <span className="eyebrow">مدیریت سامانه</span>
              <h2>مجموعه‌ها</h2>
              <p>وضعیت مجموعه‌های نمایشی.</p>
            </div>
            <div className="surface-card">
              <Row
                icon={Users}
                title="مرکز مسیر روشن"
                detail="۲۴ دانش‌آموز · ۵ مشاور"
                end={<span className="pill success">فعال</span>}
              />
              <Row
                icon={Users}
                title="آکادمی مهر"
                detail="۱۷ دانش‌آموز · ۳ مشاور"
                end={<span className="pill success">فعال</span>}
              />
            </div>
          </>
        )}
        {tab === "support" && (
          <>
            <button className="inline-back" onClick={() => navigate("more")}>
              <ArrowRight size={17} /> بازگشت
            </button>
            <div className="page-intro">
              <span className="eyebrow">خدمات کاربران</span>
              <h2>پشتیبانی</h2>
              <p>درخواست‌های اخیر و وضعیت رسیدگی.</p>
            </div>
            <div className="surface-card">
              <Row
                icon={MessageCircle}
                title="مشکل ورود دانش‌آموز"
                detail="تیکت ۱۰۴۲ · امروز"
                end={<span className="pill warning">باز</span>}
              />
              <Row
                icon={FileText}
                title="درخواست اصلاح فاکتور"
                detail="تیکت ۱۰۳۷ · دیروز"
                end={<span className="pill success">بسته</span>}
              />
            </div>
          </>
        )}
        {tab === "more" && (
          <>
            <div className="page-intro">
              <span className="eyebrow">فضای شما</span>
              <h2>امکانات بیشتر</h2>
              <p>همه بخش‌های مرتبط با نقش شما.</p>
            </div>
            <div className="surface-card">
              <Row
                icon={MessageCircle}
                title="پیام‌ها"
                detail="گفت‌وگو و ارتباط"
                onClick={() => navigate("messages")}
              />
              <Row
                icon={CalendarDays}
                title="جلسات مشاوره"
                detail="تقویم جلسات"
                onClick={() => navigate("sessions")}
              />
              {role === "counselor" && (
                <Row
                  icon={Target}
                  title="پیگیری‌های امروز"
                  detail="کارنامه و برنامه دانش‌آموزان"
                  onClick={() => navigate("followups")}
                />
              )}
              {role === "manager" && (
                <Row
                  icon={BookOpen}
                  title="مشاوران مجموعه"
                  detail="تیم و ظرفیت پذیرش"
                  onClick={() => navigate("counselors")}
                />
              )}
              {role === "admin" && (
                <>
                  <Row
                    icon={Users}
                    title="مجموعه‌ها"
                    detail="فهرست مراکز فعال"
                    onClick={() => navigate("organizations")}
                  />
                  <Row
                    icon={MessageCircle}
                    title="پشتیبانی"
                    detail="درخواست‌های کاربران"
                    onClick={() => navigate("support")}
                  />
                </>
              )}
              <Row
                icon={Target}
                title="ارزیابی‌های فردی"
                detail="علایق و عادت‌های مطالعه"
                onClick={() => navigate("assessments")}
              />
              <Row
                icon={GraduationCap}
                title="حساب کاربری"
                detail={`${account.name} · ${account.title}`}
                onClick={() =>
                  setNotice("پرونده حساب در این دمو قابل ویرایش نیست.")
                }
              />
            </div>
            <button
              className="secondary-button full"
              onClick={() => {
                setScreen("landing");
                setPassword("");
              }}
            >
              <LogOut size={18} /> خروج از پنل
            </button>
          </>
        )}
        {tab === "assessments" && (
          <>
            <button className="inline-back" onClick={() => navigate("more")}>
              <ArrowRight size={17} /> بازگشت
            </button>
            <div className="page-intro">
              <span className="eyebrow">شناخت بهتر مسیر</span>
              <h2>ارزیابی‌های فردی</h2>
              <p>نتایج به گفت‌وگو با مشاور کمک می‌کنند.</p>
            </div>
            <div className="surface-card">
              <Row
                icon={Target}
                title="پرسش‌نامه علایق هالند"
                detail="آماده انجام"
                onClick={() =>
                  setNotice("این ارزیابی هنوز در دمو قابل اجرا نیست.")
                }
              />
              <Row
                icon={BookOpen}
                title="عادت‌های مطالعه"
                detail="تکمیل‌شده"
                onClick={() =>
                  setNotice("این ارزیابی هنوز در دمو قابل اجرا نیست.")
                }
              />
            </div>
          </>
        )}
      </main>
      <nav className="bottom-nav" aria-label="ناوبری اصلی">
        {menus[role].map(([key, label, Icon]) => (
          <button
            key={key}
            className={tab === key ? "active" : ""}
            onClick={() => navigate(key)}
          >
            <Icon size={21} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
      {notice && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}
      {modal && (
        <div
          className="modal-backdrop"
          onClick={() => {
            setModal("");
            setError("");
          }}
        >
          <div
            className="modal-sheet"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-head">
              <h2>{modal === "plan" ? "فعالیت جدید" : "ثبت مطالعه"}</h2>
              <button
                aria-label="بستن"
                onClick={() => {
                  setModal("");
                  setError("");
                }}
              >
                <X size={20} />
              </button>
            </div>
            <p className="muted">
              {modal === "plan"
                ? "فعالیت را به برنامه هفتگی اضافه کنید."
                : "موضوع و مدت مطالعه را ثبت کنید."}
            </p>
            <form onSubmit={modal === "plan" ? addPlan : addLog}>
              <label className="field">
                {modal === "plan" ? "عنوان فعالیت" : "درس یا مبحث"}
                <input
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                  placeholder={
                    modal === "plan" ? "مثلاً مرور فصل تابع" : "مثلاً تمرین ریاضی"
                  }
                  autoFocus
                />
              </label>
              {modal === "log" && (
                <label className="field">
                  مدت مطالعه به دقیقه
                  <input
                    type="number"
                    min="1"
                    value={minutes}
                    onChange={(event) => setMinutes(event.target.value)}
                  />
                </label>
              )}
              {error && <p className="form-error">{error}</p>}
              <button className="primary-button full" type="submit">
                ثبت {modal === "plan" ? "فعالیت" : "مطالعه"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
