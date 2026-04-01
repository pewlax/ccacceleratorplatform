import { useState, useEffect, useCallback, useMemo } from "react";

// ─── Theme ───────────────────────────────────────────────────────────────────
const T = {
  bg: "#000000",
  bgCard: "#0A0A0A",
  bgCard2: "#111111",
  bgSidebar: "#050505",
  border: "#1A1A1A",
  borderHover: "#333333",
  text: "#FFFFFF",
  textSub: "#999999",
  textMuted: "#666666",
  accent: "#60A5FA",
  accentDim: "#60A5FA22",
  accentGlow: "#60A5FA30",
  green: "#34D399",
  red: "#F87171",
  greenBg: "#34D39915",
  redBg: "#F8717115",
};

const INVITE_CODE = "CCALIMITED2026";

// ─── Data ────────────────────────────────────────────────────────────────────
const DEMO_CLIENTS = [
  {
    id: "c1", name: "Luxe Fashion", handle: "@luxefashion", niche: "Fashion",
    avatar: "LF", color: "#60A5FA", email: "luxe@demo.com",
    followers: 284300, followersChange: 3200, following: 1420,
    posts: 1847, engagement: 4.8,
    views7d: 1420000, views30d: 5840000, views90d: 16200000,
    likes7d: 89400, likes30d: 342000, comments7d: 12300, comments30d: 48200,
    shares7d: 4200, shares30d: 16800, saves7d: 18700, saves30d: 72400,
    leads7d: 34, leads30d: 128, conversions: 42,
    reachRate: 62, storyViews: 84200,
    dailyViews: [180000, 210000, 195000, 220000, 198000, 205000, 212000],
    dailyFollowers: [284100, 284120, 284150, 284180, 284220, 284260, 284300],
    topPosts: [
      { id: "p1", caption: "Summer Collection Drop 🔥", views: 342000, likes: 28400, comments: 3200, date: "Mar 28" },
      { id: "p2", caption: "Behind the scenes at Milan", views: 289000, likes: 24100, comments: 2800, date: "Mar 25" },
      { id: "p3", caption: "Style guide: Spring essentials", views: 256000, likes: 21200, comments: 2100, date: "Mar 22" },
    ],
    competitors: [
      { name: "Vogue Style", handle: "@voguestyle", followers: 520000, engagement: 3.9, views30d: 8200000 },
      { name: "Elite Threads", handle: "@elitethreads", followers: 195000, engagement: 5.2, views30d: 4100000 },
      { name: "Mode Daily", handle: "@modedaily", followers: 310000, engagement: 4.1, views30d: 6300000 },
    ],
    notes: "Focus on Reels for Q2. Client wants 50% more video content.",
    contractEnd: "2026-08-15", plan: "Premium", monthlyBudget: 4500,
  },
  {
    id: "c2", name: "FitPro Academy", handle: "@fitproacademy", niche: "Fitness",
    avatar: "FP", color: "#60A5FA", email: "fitpro@demo.com",
    followers: 156800, followersChange: 1800, following: 890,
    posts: 2340, engagement: 6.2,
    views7d: 890000, views30d: 3420000, views90d: 9800000,
    likes7d: 67200, likes30d: 248000, comments7d: 8900, comments30d: 34200,
    shares7d: 5600, shares30d: 21400, saves7d: 22100, saves30d: 86000,
    leads7d: 52, leads30d: 198, conversions: 67,
    reachRate: 71, storyViews: 62400,
    dailyViews: [120000, 135000, 128000, 142000, 118000, 125000, 122000],
    dailyFollowers: [156500, 156520, 156560, 156610, 156680, 156740, 156800],
    topPosts: [
      { id: "p1", caption: "30-day transformation results 💪", views: 198000, likes: 18200, comments: 2400, date: "Mar 29" },
      { id: "p2", caption: "5 exercises you're doing wrong", views: 176000, likes: 15800, comments: 1900, date: "Mar 26" },
      { id: "p3", caption: "Meal prep Sunday special", views: 142000, likes: 12400, comments: 1600, date: "Mar 23" },
    ],
    competitors: [
      { name: "GymShark", handle: "@gymshark", followers: 890000, engagement: 3.2, views30d: 12400000 },
      { name: "FitFam", handle: "@fitfam_official", followers: 210000, engagement: 5.8, views30d: 4800000 },
      { name: "Iron Culture", handle: "@ironculture", followers: 134000, engagement: 6.9, views30d: 3200000 },
    ],
    notes: "Launching online coaching program in April. Need landing page content.",
    contractEnd: "2026-06-30", plan: "Standard", monthlyBudget: 2800,
  },
  {
    id: "c3", name: "Nomad Eats", handle: "@nomadeats", niche: "Food & Travel",
    avatar: "NE", color: "#60A5FA", email: "nomad@demo.com",
    followers: 98400, followersChange: 2400, following: 1200,
    posts: 1120, engagement: 7.4,
    views7d: 620000, views30d: 2480000, views90d: 7100000,
    likes7d: 48200, likes30d: 186000, comments7d: 6800, comments30d: 26400,
    shares7d: 8200, shares30d: 32800, saves7d: 31200, saves30d: 124000,
    leads7d: 18, leads30d: 72, conversions: 24,
    reachRate: 78, storyViews: 42800,
    dailyViews: [82000, 94000, 88000, 96000, 84000, 90000, 86000],
    dailyFollowers: [98100, 98140, 98180, 98240, 98300, 98350, 98400],
    topPosts: [
      { id: "p1", caption: "Hidden gems of Lisbon 🇵🇹", views: 142000, likes: 12800, comments: 1800, date: "Mar 30" },
      { id: "p2", caption: "Street food tour: Bangkok", views: 128000, likes: 11200, comments: 1600, date: "Mar 27" },
      { id: "p3", caption: "Recipe: Authentic Pad Thai", views: 118000, likes: 10400, comments: 1400, date: "Mar 24" },
    ],
    competitors: [
      { name: "Taste Atlas", handle: "@tasteatlas", followers: 420000, engagement: 4.6, views30d: 7800000 },
      { name: "Foodie Travels", handle: "@foodietravels", followers: 145000, engagement: 6.1, views30d: 3600000 },
      { name: "Wanderlust Bites", handle: "@wanderlustbites", followers: 87000, engagement: 8.2, views30d: 2100000 },
    ],
    notes: "Japan trip content series planned for May. Need 20 Reels minimum.",
    contractEnd: "2026-12-01", plan: "Premium", monthlyBudget: 3800,
  },
  {
    id: "c4", name: "TechVault", handle: "@techvault", niche: "Technology",
    avatar: "TV", color: "#60A5FA", email: "tech@demo.com",
    followers: 412000, followersChange: 5600, following: 680,
    posts: 3200, engagement: 3.9,
    views7d: 2100000, views30d: 8400000, views90d: 24600000,
    likes7d: 124000, likes30d: 486000, comments7d: 18200, comments30d: 72800,
    shares7d: 12400, shares30d: 49600, saves7d: 42000, saves30d: 168000,
    leads7d: 86, leads30d: 342, conversions: 114,
    reachRate: 58, storyViews: 148000,
    dailyViews: [280000, 310000, 295000, 320000, 298000, 305000, 292000],
    dailyFollowers: [411200, 411400, 411500, 411600, 411700, 411850, 412000],
    topPosts: [
      { id: "p1", caption: "iPhone 17 leaked features 📱", views: 520000, likes: 42000, comments: 5800, date: "Mar 31" },
      { id: "p2", caption: "AI tools that will replace your job", views: 480000, likes: 38000, comments: 4200, date: "Mar 28" },
      { id: "p3", caption: "Best budget laptops 2026", views: 380000, likes: 28400, comments: 3600, date: "Mar 25" },
    ],
    competitors: [
      { name: "MKBHD", handle: "@mkbhd", followers: 4200000, engagement: 2.8, views30d: 42000000 },
      { name: "TechLinked", handle: "@techlinked", followers: 680000, engagement: 3.4, views30d: 12800000 },
      { name: "Unbox Therapy", handle: "@unboxtherapy", followers: 920000, engagement: 3.1, views30d: 15400000 },
    ],
    notes: "Viral strategy working well. Double down on controversial tech takes.",
    contractEnd: "2027-01-15", plan: "Enterprise", monthlyBudget: 7200,
  },
];

const INITIAL_USERS = [
  { email: "pewlax@gmail.com", password: "", role: "agency", name: "Steve", needsSetup: true },
  { email: "dannyfresko92@gmail.com", password: "", role: "agency", name: "Danny", needsSetup: true },
  { email: "luxe@demo.com", password: "client123", role: "client", name: "Luxe Fashion", clientId: "c1" },
  { email: "fitpro@demo.com", password: "client123", role: "client", name: "FitPro Academy", clientId: "c2" },
  { email: "nomad@demo.com", password: "client123", role: "client", name: "Nomad Eats", clientId: "c3" },
  { email: "tech@demo.com", password: "client123", role: "client", name: "TechVault", clientId: "c4" },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const fmt = (n) => {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n?.toString() ?? "0";
};

// ─── Reusable Input ──────────────────────────────────────────────────────────
const Input = ({ label, value, onChange, type = "text", placeholder, onKeyDown, mono }) => (
  <div style={{ marginBottom: 14 }}>
    <label style={{
      fontSize: 10, color: T.textMuted, textTransform: "uppercase",
      letterSpacing: "0.12em", marginBottom: 5, display: "block",
      fontFamily: "'JetBrains Mono', monospace", fontWeight: 500,
    }}>{label}</label>
    <input value={value} onChange={onChange} type={type} placeholder={placeholder} onKeyDown={onKeyDown}
      style={{
        width: "100%", padding: "12px 14px", borderRadius: 6,
        border: `1px solid ${T.border}`, background: T.bg, color: T.text,
        fontSize: 14, outline: "none", boxSizing: "border-box",
        fontFamily: mono ? "'JetBrains Mono', monospace" : "'Söhne', 'Helvetica Neue', sans-serif",
        transition: "border-color 0.2s",
      }}
      onFocus={e => e.target.style.borderColor = T.accent}
      onBlur={e => e.target.style.borderColor = T.border}
    />
  </div>
);

// ─── Chart Components ────────────────────────────────────────────────────────
const MiniChart = ({ data, height = 48, width = 140 }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * (height - 8) - 4;
    return `${x},${y}`;
  }).join(" ");
  const areaPoints = points + ` ${width},${height} 0,${height}`;
  const uid = "mc" + Math.random().toString(36).slice(2,8);
  return (
    <svg width={width} height={height} style={{ display: "block" }}>
      <defs>
        <linearGradient id={uid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={T.accent} stopOpacity="0.2" />
          <stop offset="100%" stopColor={T.accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill={`url(#${uid})`} />
      <polyline points={points} fill="none" stroke={T.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const BarChart = ({ data, labels, height = 180, accent = T.accent }) => {
  const max = Math.max(...data) || 1;
  return (
    <div style={{ height, display: "flex", alignItems: "flex-end", gap: 6, padding: "0 4px" }}>
      {data.map((v, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <span style={{ fontSize: 9, color: T.textMuted, fontFamily: "'JetBrains Mono', monospace" }}>{fmt(v)}</span>
          <div style={{
            width: "100%", maxWidth: 32,
            height: `${(v / max) * (height - 44)}px`,
            background: `linear-gradient(180deg, ${accent}, ${accent}33)`,
            borderRadius: "3px 3px 0 0",
            transition: "height 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }} />
          <span style={{ fontSize: 9, color: T.textMuted, fontFamily: "'JetBrains Mono', monospace" }}>{labels?.[i]}</span>
        </div>
      ))}
    </div>
  );
};

const StatCard = ({ label, value, change, icon, sub }) => (
  <div style={{
    background: T.bgCard, border: `1px solid ${T.border}`,
    borderRadius: 10, padding: "16px 18px",
    display: "flex", flexDirection: "column", gap: 5,
    transition: "all 0.25s", cursor: "default",
  }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = T.borderHover; e.currentTarget.style.transform = "translateY(-1px)"; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.transform = "translateY(0)"; }}
  >
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontSize: 10, color: T.textMuted, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace" }}>{label}</span>
      <span style={{ fontSize: 15, opacity: 0.6 }}>{icon}</span>
    </div>
    <span style={{ fontSize: 24, fontWeight: 700, color: T.text, fontFamily: "'Söhne', 'Helvetica Neue', sans-serif", letterSpacing: "-0.02em" }}>{value}</span>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {change !== undefined && (
        <span style={{
          fontSize: 10, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace",
          color: change >= 0 ? T.green : T.red,
          background: change >= 0 ? T.greenBg : T.redBg,
          padding: "2px 6px", borderRadius: 3,
        }}>{change >= 0 ? "↑" : "↓"} {Math.abs(change).toFixed(1)}%</span>
      )}
      {sub && <span style={{ fontSize: 10, color: T.textMuted }}>{sub}</span>}
    </div>
  </div>
);

const CompetitorRow = ({ comp }) => (
  <div style={{
    display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr",
    padding: "12px 18px", borderBottom: `1px solid ${T.border}`,
    alignItems: "center", transition: "background 0.15s",
  }}
    onMouseEnter={e => e.currentTarget.style.background = "#080808"}
    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
  >
    <div>
      <div style={{ fontWeight: 600, color: T.text, fontSize: 13 }}>{comp.name}</div>
      <div style={{ color: T.textMuted, fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>{comp.handle}</div>
    </div>
    <span style={{ color: T.textSub, fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}>{fmt(comp.followers)}</span>
    <span style={{ color: comp.engagement >= 5 ? T.green : T.accent, fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}>{comp.engagement}%</span>
    <span style={{ color: T.textSub, fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}>{fmt(comp.views30d)}</span>
  </div>
);

// ─── Auth Screen ─────────────────────────────────────────────────────────────
const AuthScreen = ({ onLogin, users, setUsers }) => {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [niche, setNiche] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [setupUser, setSetupUser] = useState(null);
  const [setupPass, setSetupPass] = useState("");
  const [setupConfirm, setSetupConfirm] = useState("");

  const reset = () => { setError(""); setEmail(""); setPass(""); setConfirmPass(""); setName(""); setHandle(""); setNiche(""); setInviteCode(""); };

  const handleLogin = () => {
    setError(""); setLoading(true);
    setTimeout(() => {
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (!user) { setError("No account found with that email."); setLoading(false); return; }
      if (user.needsSetup) { setSetupUser(user); setMode("setup"); setLoading(false); return; }
      if (user.password !== pass) { setError("Incorrect password."); setLoading(false); return; }
      onLogin(user);
    }, 500);
  };

  const handleSetup = () => {
    setError("");
    if (setupPass.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (setupPass !== setupConfirm) { setError("Passwords don't match."); return; }
    setLoading(true);
    setTimeout(() => {
      const updated = users.map(u => u.email === setupUser.email ? { ...u, password: setupPass, needsSetup: false } : u);
      setUsers(updated);
      onLogin({ ...setupUser, password: setupPass, needsSetup: false });
    }, 500);
  };

  const handleSignUp = () => {
    setError("");
    if (!name.trim() || !email.trim() || !handle.trim()) { setError("Fill in all required fields."); return; }
    if (pass.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (pass !== confirmPass) { setError("Passwords don't match."); return; }
    if (inviteCode !== INVITE_CODE) { setError("Invalid invitation code. Contact CC Accelerator for access."); return; }
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) { setError("An account with this email already exists."); return; }
    setLoading(true);
    setTimeout(() => {
      const newId = "c" + Date.now();
      const newUser = { email, password: pass, role: "client", name, clientId: newId };
      const newClient = {
        id: newId, name, handle: handle.startsWith("@") ? handle : "@" + handle, niche: niche || "General",
        avatar: name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase(),
        color: "#60A5FA", email,
        followers: 0, followersChange: 0, following: 0, posts: 0, engagement: 0,
        views7d: 0, views30d: 0, views90d: 0, likes7d: 0, likes30d: 0, comments7d: 0, comments30d: 0,
        shares7d: 0, shares30d: 0, saves7d: 0, saves30d: 0, leads7d: 0, leads30d: 0, conversions: 0,
        reachRate: 0, storyViews: 0, dailyViews: [0,0,0,0,0,0,0], dailyFollowers: [0,0,0,0,0,0,0],
        topPosts: [], competitors: [], notes: "", contractEnd: "", plan: "Standard", monthlyBudget: 0,
      };
      setUsers(prev => [...prev, newUser]);
      DEMO_CLIENTS.push(newClient);
      onLogin(newUser);
    }, 500);
  };

  const Btn = ({ onClick, children, primary, disabled }) => (
    <button onClick={onClick} disabled={disabled} style={{
      width: "100%", padding: "13px", borderRadius: 6, cursor: "pointer",
      border: primary ? "none" : `1px solid ${T.border}`,
      background: primary ? T.text : "transparent",
      color: primary ? T.bg : T.textSub,
      fontSize: 14, fontWeight: primary ? 600 : 400,
      fontFamily: "'Söhne', 'Helvetica Neue', sans-serif",
      opacity: disabled ? 0.5 : 1, transition: "opacity 0.2s",
    }}>{children}</button>
  );

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: T.bg, fontFamily: "'Söhne', 'Helvetica Neue', sans-serif",
    }}>
      {/* Grid BG */}
      <div style={{
        position: "fixed", inset: 0, opacity: 0.025,
        backgroundImage: `linear-gradient(${T.text} 1px, transparent 1px), linear-gradient(90deg, ${T.text} 1px, transparent 1px)`,
        backgroundSize: "80px 80px", pointerEvents: "none",
      }} />

      <div style={{
        width: mode === "signup" ? 460 : 400, padding: "40px 36px", borderRadius: 12,
        background: T.bgCard, border: `1px solid ${T.border}`,
        boxShadow: "0 40px 80px rgba(0,0,0,0.6)", position: "relative", zIndex: 1,
      }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 50, height: 50, borderRadius: 10,
            background: T.text, color: T.bg,
            fontSize: 20, fontWeight: 800, marginBottom: 14,
          }}>CC</div>
          <h1 style={{ color: T.text, fontSize: 20, fontWeight: 700, margin: 0 }}>CC Accelerator</h1>
          <p style={{ color: T.textMuted, fontSize: 12, marginTop: 5 }}>
            {mode === "login" ? "Sign in to your account" : mode === "setup" ? "Create your password" : "Create your client account"}
          </p>
        </div>

        {/* Login */}
        {mode === "login" && (
          <>
            <Input label="Email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" onKeyDown={e => e.key === "Enter" && handleLogin()} />
            <Input label="Password" value={pass} onChange={e => setPass(e.target.value)} type="password" placeholder="••••••••" onKeyDown={e => e.key === "Enter" && handleLogin()} />
            {error && <div style={{ color: T.red, fontSize: 12, padding: "8px 12px", background: T.redBg, borderRadius: 6, marginBottom: 14 }}>{error}</div>}
            <Btn onClick={handleLogin} primary disabled={loading}>{loading ? "Signing in..." : "Sign In"}</Btn>
            <div style={{ textAlign: "center", marginTop: 20 }}>
              <span style={{ color: T.textMuted, fontSize: 13 }}>New client? </span>
              <button onClick={() => { setMode("signup"); reset(); }} style={{
                background: "none", border: "none", color: T.accent, fontSize: 13, cursor: "pointer",
                fontWeight: 600, fontFamily: "'Söhne', 'Helvetica Neue', sans-serif",
                textDecoration: "underline", textUnderlineOffset: 3,
              }}>Create account</button>
            </div>
            <div style={{ marginTop: 24, padding: 14, background: T.bg, borderRadius: 8, border: `1px solid ${T.border}` }}>
              <p style={{ color: T.textMuted, fontSize: 10, margin: "0 0 6px", fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase", letterSpacing: "0.1em" }}>Founder Accounts</p>
              <p style={{ color: T.textSub, fontSize: 12, margin: "2px 0", lineHeight: 1.8 }}>
                <span style={{ color: T.text, fontWeight: 600 }}>Steve</span> — pewlax@gmail.com<br />
                <span style={{ color: T.text, fontWeight: 600 }}>Danny</span> — dannyfresko92@gmail.com<br />
                <span style={{ color: T.textMuted, fontSize: 10 }}>First login will prompt password creation</span>
              </p>
              <div style={{ borderTop: `1px solid ${T.border}`, marginTop: 8, paddingTop: 8 }}>
                <p style={{ color: T.textMuted, fontSize: 10, margin: "0 0 3px", fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase", letterSpacing: "0.1em" }}>Demo Client</p>
                <p style={{ color: T.textSub, fontSize: 12, margin: 0 }}>luxe@demo.com / client123</p>
              </div>
            </div>
          </>
        )}

        {/* Setup password for founders */}
        {mode === "setup" && setupUser && (
          <>
            <div style={{ padding: "12px 14px", background: T.accentDim, borderRadius: 8, marginBottom: 18, border: `1px solid ${T.accent}22` }}>
              <p style={{ color: T.accent, fontSize: 13, margin: 0 }}>Welcome, <strong>{setupUser.name}</strong>. Set your password to get started.</p>
            </div>
            <Input label="New Password" value={setupPass} onChange={e => setSetupPass(e.target.value)} type="password" placeholder="Min. 6 characters" />
            <Input label="Confirm Password" value={setupConfirm} onChange={e => setSetupConfirm(e.target.value)} type="password" placeholder="Re-enter password" onKeyDown={e => e.key === "Enter" && handleSetup()} />
            {error && <div style={{ color: T.red, fontSize: 12, padding: "8px 12px", background: T.redBg, borderRadius: 6, marginBottom: 14 }}>{error}</div>}
            <Btn onClick={handleSetup} primary disabled={loading}>{loading ? "Setting up..." : "Set Password & Continue"}</Btn>
            <div style={{ height: 8 }} />
            <Btn onClick={() => { setMode("login"); setError(""); setSetupUser(null); }}>Back to login</Btn>
          </>
        )}

        {/* Sign Up */}
        {mode === "signup" && (
          <>
            <Input label="Brand / Full Name *" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Acme Studios" />
            <Input label="Email *" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@brand.com" />
            <Input label="Instagram Handle *" value={handle} onChange={e => setHandle(e.target.value)} placeholder="@yourbrand" />
            <Input label="Niche" value={niche} onChange={e => setNiche(e.target.value)} placeholder="e.g. Fashion, Fitness, Tech" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <Input label="Password *" value={pass} onChange={e => setPass(e.target.value)} type="password" placeholder="Min 6 chars" />
              <Input label="Confirm *" value={confirmPass} onChange={e => setConfirmPass(e.target.value)} type="password" placeholder="Re-enter" />
            </div>
            <Input label="Invitation Code *" value={inviteCode} onChange={e => setInviteCode(e.target.value)} placeholder="Enter code" mono />
            {inviteCode === INVITE_CODE && <span style={{ fontSize: 11, color: T.green, display: "block", marginTop: -8, marginBottom: 10 }}>✓ Valid code</span>}
            {error && <div style={{ color: T.red, fontSize: 12, padding: "8px 12px", background: T.redBg, borderRadius: 6, marginBottom: 14 }}>{error}</div>}
            <Btn onClick={handleSignUp} primary disabled={loading}>{loading ? "Creating account..." : "Create Account"}</Btn>
            <div style={{ height: 8 }} />
            <Btn onClick={() => { setMode("login"); reset(); }}>Already have an account? Sign in</Btn>
          </>
        )}
      </div>
    </div>
  );
};

// ─── Client Dashboard ────────────────────────────────────────────────────────
const ClientDashboard = ({ client, onLogout }) => {
  const [tab, setTab] = useState("overview");
  const c = client;

  return (
    <div style={{ minHeight: "100vh", background: T.bg, fontFamily: "'Söhne', 'Helvetica Neue', sans-serif" }}>
      <header style={{
        padding: "12px 32px", borderBottom: `1px solid ${T.border}`,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: T.bgCard + "DD", backdropFilter: "blur(12px)",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 32, height: 32, borderRadius: 6, background: T.text, color: T.bg, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 11 }}>{c.avatar}</div>
          <div>
            <h2 style={{ color: T.text, margin: 0, fontSize: 15, fontWeight: 700 }}>{c.name}</h2>
            <span style={{ color: T.textMuted, fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>{c.handle}</span>
          </div>
        </div>
        <button onClick={onLogout} style={{ padding: "7px 16px", borderRadius: 6, border: `1px solid ${T.border}`, background: "transparent", color: T.textSub, fontSize: 12, cursor: "pointer", fontFamily: "'Söhne', 'Helvetica Neue', sans-serif" }}>Logout</button>
      </header>

      <div style={{ padding: "0 32px", borderBottom: `1px solid ${T.border}`, display: "flex" }}>
        {["overview", "content", "competitors"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: "12px 20px", border: "none", background: "transparent", cursor: "pointer",
            color: tab === t ? T.text : T.textMuted, fontSize: 13, fontWeight: 600,
            borderBottom: tab === t ? `2px solid ${T.accent}` : "2px solid transparent",
            fontFamily: "'Söhne', 'Helvetica Neue', sans-serif", textTransform: "capitalize",
          }}>{t}</button>
        ))}
      </div>

      <div style={{ padding: 28, maxWidth: 1400, margin: "0 auto" }}>
        {tab === "overview" && (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 12, marginBottom: 24 }}>
              <StatCard label="Followers" value={fmt(c.followers)} change={c.followers ? (c.followersChange / c.followers) * 100 : 0} icon="👥" sub={`+${fmt(c.followersChange)}`} />
              <StatCard label="Views (7d)" value={fmt(c.views7d)} change={12.4} icon="👁" />
              <StatCard label="Views (30d)" value={fmt(c.views30d)} change={8.2} icon="📊" />
              <StatCard label="Engagement" value={c.engagement + "%"} change={0.8} icon="💬" />
              <StatCard label="Likes (7d)" value={fmt(c.likes7d)} change={6.2} icon="❤️" />
              <StatCard label="Comments (7d)" value={fmt(c.comments7d)} change={4.8} icon="💭" />
              <StatCard label="Saves (7d)" value={fmt(c.saves7d)} change={15.2} icon="🔖" />
              <StatCard label="Leads (30d)" value={c.leads30d} change={22.1} icon="🎯" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, padding: 20 }}>
                <h3 style={{ color: T.text, margin: "0 0 16px", fontSize: 13, fontWeight: 600 }}>Views This Week</h3>
                <BarChart data={c.dailyViews} labels={DAYS} />
              </div>
              <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, padding: 20 }}>
                <h3 style={{ color: T.text, margin: "0 0 16px", fontSize: 13, fontWeight: 600 }}>Follower Growth</h3>
                <BarChart data={c.dailyFollowers.map((v,i,a) => i === 0 ? 0 : v - a[i-1])} labels={DAYS} accent={T.green} />
              </div>
            </div>
          </>
        )}

        {tab === "content" && (
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, padding: 20 }}>
            <h3 style={{ color: T.text, margin: "0 0 18px", fontSize: 13, fontWeight: 600 }}>Top Performing Posts</h3>
            {(!c.topPosts || !c.topPosts.length) && <p style={{ color: T.textMuted, fontSize: 13 }}>No posts tracked yet.</p>}
            {(c.topPosts || []).map((post, i) => (
              <div key={post.id} style={{
                display: "grid", gridTemplateColumns: "auto 2fr 1fr 1fr 1fr",
                padding: "13px 0", borderBottom: i < c.topPosts.length - 1 ? `1px solid ${T.border}` : "none",
                alignItems: "center", gap: 14,
              }}>
                <span style={{ color: T.accent, fontSize: 12, fontFamily: "'JetBrains Mono', monospace", width: 20 }}>#{i+1}</span>
                <div>
                  <div style={{ color: T.text, fontSize: 13, fontWeight: 500 }}>{post.caption}</div>
                  <div style={{ color: T.textMuted, fontSize: 10, marginTop: 2 }}>{post.date}</div>
                </div>
                {[{v: post.views, l: "views"}, {v: post.likes, l: "likes"}, {v: post.comments, l: "comments"}].map(x => (
                  <div key={x.l} style={{ textAlign: "center" }}>
                    <div style={{ color: T.text, fontSize: 14, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>{fmt(x.v)}</div>
                    <div style={{ color: T.textMuted, fontSize: 9 }}>{x.l}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {tab === "competitors" && (
          <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: `1px solid ${T.border}` }}>
              <h3 style={{ color: T.text, margin: 0, fontSize: 13, fontWeight: 600 }}>Competitors in {c.niche}</h3>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", padding: "10px 18px", borderBottom: `1px solid ${T.border}` }}>
              {["Account", "Followers", "Engagement", "Views (30d)"].map(h => (
                <span key={h} style={{ fontSize: 9, color: T.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "'JetBrains Mono', monospace" }}>{h}</span>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", padding: "12px 18px", borderBottom: `1px solid ${T.border}`, background: T.accentDim }}>
              <div><div style={{ fontWeight: 600, color: T.accent, fontSize: 13 }}>{c.name} (You)</div><div style={{ color: T.textMuted, fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>{c.handle}</div></div>
              <span style={{ color: T.text, fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}>{fmt(c.followers)}</span>
              <span style={{ color: T.green, fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}>{c.engagement}%</span>
              <span style={{ color: T.text, fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}>{fmt(c.views30d)}</span>
            </div>
            {(!c.competitors || !c.competitors.length) && <div style={{ padding: 20, textAlign: "center", color: T.textMuted, fontSize: 12 }}>No competitors tracked.</div>}
            {(c.competitors || []).map((comp, i) => <CompetitorRow key={i} comp={comp} />)}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Agency Dashboard ────────────────────────────────────────────────────────
const AgencyDashboard = ({ onLogout, userName }) => {
  const [selectedClient, setSelectedClient] = useState(null);
  const [view, setView] = useState("overview");
  const [clientTab, setClientTab] = useState("analytics");
  const [editingNotes, setEditingNotes] = useState(false);
  const [notes, setNotes] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [addCompModal, setAddCompModal] = useState(false);
  const [newComp, setNewComp] = useState({ name: "", handle: "", followers: "", engagement: "", views30d: "" });
  const [customClients, setCustomClients] = useState([]);
  const [addClientModal, setAddClientModal] = useState(false);
  const [newClient, setNewClient] = useState({ name: "", handle: "", niche: "", email: "" });

  const allClients = [...DEMO_CLIENTS, ...customClients];
  const totalFollowers = allClients.reduce((a, c) => a + c.followers, 0);
  const totalViews = allClients.reduce((a, c) => a + c.views30d, 0);
  const totalLeads = allClients.reduce((a, c) => a + c.leads30d, 0);
  const avgEngagement = allClients.length ? (allClients.reduce((a, c) => a + c.engagement, 0) / allClients.length).toFixed(1) : "0";
  const totalRevenue = allClients.reduce((a, c) => a + (c.monthlyBudget || 0), 0);

  const filteredClients = allClients.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.handle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.niche.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openClient = (client) => { setSelectedClient(client); setView("client"); setClientTab("analytics"); };

  const addClient = () => {
    if (!newClient.name || !newClient.handle) return;
    setCustomClients(prev => [...prev, {
      ...newClient, id: "c" + Date.now(), color: "#60A5FA",
      avatar: newClient.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase(),
      followers: 0, followersChange: 0, following: 0, posts: 0, engagement: 0,
      views7d: 0, views30d: 0, views90d: 0, likes7d: 0, likes30d: 0, comments7d: 0, comments30d: 0,
      shares7d: 0, shares30d: 0, saves7d: 0, saves30d: 0, leads7d: 0, leads30d: 0, conversions: 0,
      reachRate: 0, storyViews: 0, dailyViews: [0,0,0,0,0,0,0], dailyFollowers: [0,0,0,0,0,0,0],
      topPosts: [], competitors: [], notes: "", contractEnd: "", plan: "Standard", monthlyBudget: 0,
    }]);
    setNewClient({ name: "", handle: "", niche: "", email: "" });
    setAddClientModal(false);
  };

  const c = selectedClient;

  const Modal = ({ children, onClose }) => (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, backdropFilter: "blur(4px)" }} onClick={onClose}>
      <div style={{ width: 440, padding: 28, borderRadius: 10, background: T.bgCard2, border: `1px solid ${T.border}`, boxShadow: "0 32px 64px rgba(0,0,0,0.7)" }} onClick={e => e.stopPropagation()}>{children}</div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: T.bg, fontFamily: "'Söhne', 'Helvetica Neue', sans-serif", display: "flex" }}>
      {/* Sidebar */}
      <aside style={{ width: 240, background: T.bgSidebar, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", position: "fixed", top: 0, bottom: 0, zIndex: 200 }}>
        <div style={{ padding: "20px 16px", borderBottom: `1px solid ${T.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 6, background: T.text, color: T.bg, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 12 }}>CC</div>
            <div>
              <div style={{ color: T.text, fontWeight: 700, fontSize: 14 }}>CC Accelerator</div>
              <div style={{ color: T.textMuted, fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }}>Hi, {userName}</div>
            </div>
          </div>
        </div>

        <div style={{ padding: "12px 10px" }}>
          <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search..."
            style={{ width: "100%", padding: "8px 10px", borderRadius: 6, border: `1px solid ${T.border}`, background: T.bg, color: T.text, fontSize: 12, outline: "none", boxSizing: "border-box", fontFamily: "'Söhne', 'Helvetica Neue', sans-serif" }}
            onFocus={e => e.target.style.borderColor = T.accent}
            onBlur={e => e.target.style.borderColor = T.border}
          />
        </div>

        <nav style={{ flex: 1, overflow: "auto", padding: "0 6px" }}>
          <button onClick={() => { setView("overview"); setSelectedClient(null); }} style={{
            width: "100%", padding: "10px 10px", borderRadius: 6, border: "none", cursor: "pointer",
            background: view === "overview" ? T.accentDim : "transparent",
            color: view === "overview" ? T.accent : T.textSub,
            fontSize: 12, fontWeight: 600, textAlign: "left", marginBottom: 2,
            fontFamily: "'Söhne', 'Helvetica Neue', sans-serif", display: "flex", alignItems: "center", gap: 8,
          }}>◻ Overview</button>

          <div style={{ padding: "8px 10px 4px", fontSize: 9, color: T.textMuted, textTransform: "uppercase", letterSpacing: "0.14em", fontFamily: "'JetBrains Mono', monospace" }}>Clients · {allClients.length}</div>

          {filteredClients.map(client => (
            <button key={client.id} onClick={() => openClient(client)} style={{
              width: "100%", padding: "8px 10px", borderRadius: 6, border: "none", cursor: "pointer",
              background: selectedClient?.id === client.id ? T.accentDim : "transparent",
              color: selectedClient?.id === client.id ? T.text : T.textSub,
              fontSize: 12, fontWeight: 500, textAlign: "left", marginBottom: 1,
              fontFamily: "'Söhne', 'Helvetica Neue', sans-serif", display: "flex", alignItems: "center", gap: 8,
            }}>
              <div style={{
                width: 24, height: 24, borderRadius: 5, flexShrink: 0,
                background: selectedClient?.id === client.id ? T.text : T.borderHover,
                color: selectedClient?.id === client.id ? T.bg : T.textSub,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 8, fontWeight: 700,
              }}>{client.avatar}</div>
              <div style={{ overflow: "hidden" }}>
                <div style={{ fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{client.name}</div>
                <div style={{ fontSize: 9, color: T.textMuted, fontFamily: "'JetBrains Mono', monospace" }}>{client.niche}</div>
              </div>
            </button>
          ))}

          <button onClick={() => setAddClientModal(true)} style={{
            width: "100%", padding: "8px 10px", borderRadius: 6,
            border: `1px dashed ${T.border}`, cursor: "pointer",
            background: "transparent", color: T.textMuted,
            fontSize: 12, textAlign: "left", marginTop: 4,
            fontFamily: "'Söhne', 'Helvetica Neue', sans-serif", display: "flex", alignItems: "center", gap: 8,
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent; e.currentTarget.style.color = T.accent; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.textMuted; }}
          >+ Add Client</button>
        </nav>

        <div style={{ padding: "12px", borderTop: `1px solid ${T.border}` }}>
          <button onClick={onLogout} style={{ width: "100%", padding: "8px", borderRadius: 6, border: `1px solid ${T.border}`, background: "transparent", color: T.textMuted, fontSize: 11, cursor: "pointer", fontFamily: "'Söhne', 'Helvetica Neue', sans-serif" }}>Logout</button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, marginLeft: 240, minHeight: "100vh" }}>
        {view === "overview" && (
          <div style={{ padding: 28 }}>
            <div style={{ marginBottom: 24 }}>
              <h1 style={{ color: T.text, fontSize: 22, fontWeight: 700, margin: "0 0 4px" }}>Agency Overview</h1>
              <p style={{ color: T.textMuted, fontSize: 12, margin: 0 }}>All client performance at a glance</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginBottom: 24 }}>
              <StatCard label="Total Reach" value={fmt(totalFollowers)} change={2.8} icon="👥" />
              <StatCard label="Views (30d)" value={fmt(totalViews)} change={9.4} icon="👁" />
              <StatCard label="Total Leads" value={totalLeads} change={18.2} icon="🎯" />
              <StatCard label="Avg Engagement" value={avgEngagement + "%"} change={1.2} icon="📈" />
              <StatCard label="MRR" value={"$" + totalRevenue.toLocaleString()} change={5.4} icon="💰" />
            </div>

            <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, overflow: "hidden" }}>
              <div style={{ padding: "16px 20px", borderBottom: `1px solid ${T.border}` }}>
                <h3 style={{ color: T.text, margin: 0, fontSize: 13, fontWeight: 600 }}>Client Performance</h3>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "2fr repeat(6, 1fr)", padding: "8px 18px", borderBottom: `1px solid ${T.border}` }}>
                {["Client", "Followers", "Views (7d)", "Eng.", "Leads", "Plan", "Revenue"].map(h => (
                  <span key={h} style={{ fontSize: 9, color: T.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "'JetBrains Mono', monospace" }}>{h}</span>
                ))}
              </div>
              {allClients.map(client => (
                <div key={client.id} onClick={() => openClient(client)} style={{
                  display: "grid", gridTemplateColumns: "2fr repeat(6, 1fr)",
                  padding: "12px 18px", borderBottom: `1px solid ${T.border}`,
                  alignItems: "center", cursor: "pointer", transition: "background 0.15s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = T.bgCard}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 6, background: T.borderHover, color: T.text, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700 }}>{client.avatar}</div>
                    <div>
                      <div style={{ color: T.text, fontWeight: 600, fontSize: 12 }}>{client.name}</div>
                      <div style={{ color: T.textMuted, fontSize: 9, fontFamily: "'JetBrains Mono', monospace" }}>{client.handle}</div>
                    </div>
                  </div>
                  <span style={{ color: T.textSub, fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>{fmt(client.followers)}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ color: T.textSub, fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>{fmt(client.views7d)}</span>
                    <MiniChart data={client.dailyViews} height={18} width={44} />
                  </div>
                  <span style={{ color: client.engagement >= 5 ? T.green : T.accent, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>{client.engagement}%</span>
                  <span style={{ color: T.textSub, fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>{client.leads30d}</span>
                  <span style={{ fontSize: 9, padding: "2px 7px", borderRadius: 3, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", background: T.accentDim, color: T.accent }}>{client.plan}</span>
                  <span style={{ color: T.green, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>${(client.monthlyBudget || 0).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Client Detail */}
        {view === "client" && c && (
          <div>
            <div style={{ padding: "20px 28px", borderBottom: `1px solid ${T.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: T.text, color: T.bg, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15 }}>{c.avatar}</div>
                <div>
                  <h1 style={{ color: T.text, margin: 0, fontSize: 20, fontWeight: 700 }}>{c.name}</h1>
                  <div style={{ display: "flex", gap: 12, marginTop: 3, alignItems: "center" }}>
                    <span style={{ color: T.textMuted, fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>{c.handle}</span>
                    <span style={{ color: T.border }}>·</span>
                    <span style={{ color: T.textSub, fontSize: 11 }}>{c.niche}</span>
                    <span style={{ fontSize: 9, padding: "2px 7px", borderRadius: 3, fontWeight: 600, background: T.accentDim, color: T.accent, fontFamily: "'JetBrains Mono', monospace" }}>{c.plan}</span>
                  </div>
                </div>
              </div>
              <button onClick={() => { setView("overview"); setSelectedClient(null); }} style={{ padding: "8px 16px", borderRadius: 6, border: `1px solid ${T.border}`, background: "transparent", color: T.textSub, fontSize: 12, cursor: "pointer", fontFamily: "'Söhne', 'Helvetica Neue', sans-serif" }}>← Back</button>
            </div>

            <div style={{ padding: "0 28px", borderBottom: `1px solid ${T.border}`, display: "flex" }}>
              {["analytics", "content", "competitors", "details"].map(t => (
                <button key={t} onClick={() => setClientTab(t)} style={{
                  padding: "12px 20px", border: "none", background: "transparent", cursor: "pointer",
                  color: clientTab === t ? T.text : T.textMuted, fontSize: 12, fontWeight: 600,
                  borderBottom: clientTab === t ? `2px solid ${T.accent}` : "2px solid transparent",
                  fontFamily: "'Söhne', 'Helvetica Neue', sans-serif", textTransform: "capitalize",
                }}>{t}</button>
              ))}
            </div>

            <div style={{ padding: 28 }}>
              {clientTab === "analytics" && (
                <>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10, marginBottom: 20 }}>
                    <StatCard label="Followers" value={fmt(c.followers)} change={c.followers ? (c.followersChange / c.followers) * 100 : 0} icon="👥" sub={`+${fmt(c.followersChange)}`} />
                    <StatCard label="Views (7d)" value={fmt(c.views7d)} change={12.4} icon="👁" />
                    <StatCard label="Views (30d)" value={fmt(c.views30d)} change={8.2} icon="📊" />
                    <StatCard label="Views (90d)" value={fmt(c.views90d)} change={15.6} icon="📈" />
                    <StatCard label="Likes (7d)" value={fmt(c.likes7d)} change={6.2} icon="❤️" />
                    <StatCard label="Comments (7d)" value={fmt(c.comments7d)} change={4.8} icon="💬" />
                    <StatCard label="Shares (7d)" value={fmt(c.shares7d)} change={9.1} icon="🔄" />
                    <StatCard label="Saves (7d)" value={fmt(c.saves7d)} change={15.2} icon="🔖" />
                    <StatCard label="Engagement" value={c.engagement + "%"} change={0.8} icon="⚡" />
                    <StatCard label="Reach Rate" value={c.reachRate + "%"} change={3.2} icon="🌍" />
                    <StatCard label="Leads (30d)" value={c.leads30d} change={22.1} icon="🎯" />
                    <StatCard label="Conversions" value={c.conversions} change={14.6} icon="💰" />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                    <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, padding: 20 }}>
                      <h3 style={{ color: T.text, margin: "0 0 16px", fontSize: 13, fontWeight: 600 }}>Daily Views</h3>
                      <BarChart data={c.dailyViews} labels={DAYS} />
                    </div>
                    <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, padding: 20 }}>
                      <h3 style={{ color: T.text, margin: "0 0 16px", fontSize: 13, fontWeight: 600 }}>Follower Growth</h3>
                      <BarChart data={c.dailyFollowers.map((v,i,a) => i === 0 ? 0 : v - a[i-1])} labels={DAYS} accent={T.green} />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
                    <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, padding: 20 }}>
                      <h3 style={{ color: T.text, margin: "0 0 12px", fontSize: 13, fontWeight: 600 }}>Engagement Split</h3>
                      {[
                        { label: "Likes", value: c.likes30d, color: T.accent },
                        { label: "Comments", value: c.comments30d, color: T.green },
                        { label: "Shares", value: c.shares30d, color: "#FBBF24" },
                        { label: "Saves", value: c.saves30d, color: "#A78BFA" },
                      ].map(item => {
                        const total = c.likes30d + c.comments30d + c.shares30d + c.saves30d || 1;
                        const pctVal = ((item.value / total) * 100).toFixed(1);
                        return (
                          <div key={item.label} style={{ marginBottom: 10 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                              <span style={{ color: T.textSub, fontSize: 11 }}>{item.label}</span>
                              <span style={{ color: item.color, fontSize: 11, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>{pctVal}%</span>
                            </div>
                            <div style={{ height: 3, background: T.border, borderRadius: 2 }}>
                              <div style={{ width: pctVal + "%", height: "100%", background: item.color, borderRadius: 2 }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, padding: 20 }}>
                      <h3 style={{ color: T.text, margin: "0 0 12px", fontSize: 13, fontWeight: 600 }}>7d vs 30d</h3>
                      {[{l:"Likes",a:c.likes7d,b:c.likes30d},{l:"Comments",a:c.comments7d,b:c.comments30d},{l:"Shares",a:c.shares7d,b:c.shares30d},{l:"Saves",a:c.saves7d,b:c.saves30d},{l:"Leads",a:c.leads7d,b:c.leads30d}].map(r => (
                        <div key={r.l} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${T.border}` }}>
                          <span style={{ color: T.textSub, fontSize: 11 }}>{r.l}</span>
                          <div style={{ display: "flex", gap: 12 }}>
                            <span style={{ color: T.text, fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>{fmt(r.a)} <span style={{ color: T.textMuted, fontSize: 8 }}>7d</span></span>
                            <span style={{ color: T.text, fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>{fmt(r.b)} <span style={{ color: T.textMuted, fontSize: 8 }}>30d</span></span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, padding: 20 }}>
                      <h3 style={{ color: T.text, margin: "0 0 12px", fontSize: 13, fontWeight: 600 }}>Quick Stats</h3>
                      {[{l:"Story Views",v:fmt(c.storyViews)},{l:"Posts",v:c.posts?.toLocaleString()||"0"},{l:"Following",v:c.following?.toLocaleString()||"0"},{l:"Budget",v:"$"+(c.monthlyBudget||0).toLocaleString()},{l:"Contract",v:c.contractEnd||"N/A"}].map(r => (
                        <div key={r.l} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${T.border}` }}>
                          <span style={{ color: T.textSub, fontSize: 11 }}>{r.l}</span>
                          <span style={{ color: T.text, fontSize: 11, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>{r.v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {clientTab === "content" && (
                <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, padding: 20 }}>
                  <h3 style={{ color: T.text, margin: "0 0 18px", fontSize: 13, fontWeight: 600 }}>Top Posts</h3>
                  {(!c.topPosts || !c.topPosts.length) && <p style={{ color: T.textMuted, fontSize: 12 }}>No posts tracked yet.</p>}
                  {(c.topPosts || []).map((post, i) => (
                    <div key={post.id} style={{
                      display: "grid", gridTemplateColumns: "auto 2fr 1fr 1fr 1fr",
                      padding: "13px 0", borderBottom: i < c.topPosts.length - 1 ? `1px solid ${T.border}` : "none",
                      alignItems: "center", gap: 16,
                    }}>
                      <div style={{ width: 28, height: 28, borderRadius: 6, background: T.accentDim, display: "flex", alignItems: "center", justifyContent: "center", color: T.accent, fontWeight: 700, fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>#{i+1}</div>
                      <div>
                        <div style={{ color: T.text, fontSize: 12, fontWeight: 600 }}>{post.caption}</div>
                        <div style={{ color: T.textMuted, fontSize: 10, marginTop: 2 }}>{post.date}</div>
                      </div>
                      {[{v:post.views,l:"views"},{v:post.likes,l:"likes"},{v:post.comments,l:"comments"}].map(x => (
                        <div key={x.l} style={{ textAlign: "center" }}>
                          <div style={{ color: T.text, fontSize: 14, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{fmt(x.v)}</div>
                          <div style={{ color: T.textMuted, fontSize: 9 }}>{x.l}</div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              {clientTab === "competitors" && (
                <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, overflow: "hidden" }}>
                  <div style={{ padding: "16px 20px", borderBottom: `1px solid ${T.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 style={{ color: T.text, margin: 0, fontSize: 13, fontWeight: 600 }}>Competitors — {c.niche}</h3>
                    <button onClick={() => setAddCompModal(true)} style={{ padding: "6px 12px", borderRadius: 4, border: `1px solid ${T.border}`, background: "transparent", color: T.accent, fontSize: 11, cursor: "pointer", fontFamily: "'Söhne', 'Helvetica Neue', sans-serif" }}>+ Add</button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", padding: "8px 18px", borderBottom: `1px solid ${T.border}` }}>
                    {["Account", "Followers", "Engagement", "Views (30d)"].map(h => (
                      <span key={h} style={{ fontSize: 9, color: T.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "'JetBrains Mono', monospace" }}>{h}</span>
                    ))}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", padding: "12px 18px", borderBottom: `1px solid ${T.border}`, background: T.accentDim }}>
                    <div><div style={{ fontWeight: 600, color: T.accent, fontSize: 12 }}>{c.name} (Client)</div><div style={{ color: T.textMuted, fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }}>{c.handle}</div></div>
                    <span style={{ color: T.text, fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>{fmt(c.followers)}</span>
                    <span style={{ color: T.green, fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>{c.engagement}%</span>
                    <span style={{ color: T.text, fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>{fmt(c.views30d)}</span>
                  </div>
                  {(!c.competitors || !c.competitors.length) && <div style={{ padding: 18, textAlign: "center", color: T.textMuted, fontSize: 11 }}>No competitors tracked.</div>}
                  {(c.competitors || []).map((comp, i) => <CompetitorRow key={i} comp={comp} />)}
                </div>
              )}

              {clientTab === "details" && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, padding: 20 }}>
                    <h3 style={{ color: T.text, margin: "0 0 16px", fontSize: 13, fontWeight: 600 }}>Client Info</h3>
                    {[{l:"Name",v:c.name},{l:"Instagram",v:c.handle},{l:"Niche",v:c.niche},{l:"Email",v:c.email},{l:"Plan",v:c.plan},{l:"Budget",v:"$"+(c.monthlyBudget||0).toLocaleString()},{l:"Contract End",v:c.contractEnd||"N/A"},{l:"Posts",v:c.posts?.toLocaleString()||"0"}].map(r => (
                      <div key={r.l} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: `1px solid ${T.border}` }}>
                        <span style={{ color: T.textSub, fontSize: 12 }}>{r.l}</span>
                        <span style={{ color: T.text, fontSize: 12, fontWeight: 500, fontFamily: "'JetBrains Mono', monospace" }}>{r.v}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, padding: 20 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                      <h3 style={{ color: T.text, margin: 0, fontSize: 13, fontWeight: 600 }}>Notes</h3>
                      <button onClick={() => setEditingNotes(!editingNotes)} style={{ padding: "4px 10px", borderRadius: 4, border: `1px solid ${T.border}`, background: "transparent", color: editingNotes ? T.green : T.textSub, fontSize: 10, cursor: "pointer", fontFamily: "'JetBrains Mono', monospace" }}>{editingNotes ? "Save" : "Edit"}</button>
                    </div>
                    {editingNotes ? (
                      <textarea value={notes[c.id] ?? c.notes ?? ""} onChange={e => setNotes(prev => ({ ...prev, [c.id]: e.target.value }))}
                        style={{ width: "100%", minHeight: 200, padding: 12, borderRadius: 6, border: `1px solid ${T.border}`, background: T.bg, color: T.text, fontSize: 12, lineHeight: 1.7, outline: "none", resize: "vertical", fontFamily: "'Söhne', 'Helvetica Neue', sans-serif", boxSizing: "border-box" }}
                      />
                    ) : (
                      <p style={{ color: T.textSub, fontSize: 12, lineHeight: 1.8, margin: 0 }}>{notes[c.id] ?? c.notes ?? "No notes. Click Edit to add."}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {addClientModal && (
        <Modal onClose={() => setAddClientModal(false)}>
          <h3 style={{ color: T.text, margin: "0 0 20px", fontSize: 16, fontWeight: 700 }}>Add Client</h3>
          {[{k:"name",l:"Name *",p:"Brand Studio"},{k:"handle",l:"Instagram *",p:"@brand"},{k:"niche",l:"Niche",p:"Fashion"},{k:"email",l:"Email",p:"client@brand.com"}].map(f => (
            <Input key={f.k} label={f.l} value={newClient[f.k]} onChange={e => setNewClient(prev => ({...prev, [f.k]: e.target.value}))} placeholder={f.p} />
          ))}
          <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
            <button onClick={() => setAddClientModal(false)} style={{ flex: 1, padding: "11px", borderRadius: 6, border: `1px solid ${T.border}`, background: "transparent", color: T.textSub, fontSize: 12, cursor: "pointer", fontFamily: "'Söhne', 'Helvetica Neue', sans-serif" }}>Cancel</button>
            <button onClick={addClient} style={{ flex: 1, padding: "11px", borderRadius: 6, border: "none", background: T.text, color: T.bg, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "'Söhne', 'Helvetica Neue', sans-serif" }}>Add</button>
          </div>
        </Modal>
      )}

      {addCompModal && (
        <Modal onClose={() => setAddCompModal(false)}>
          <h3 style={{ color: T.text, margin: "0 0 20px", fontSize: 16, fontWeight: 700 }}>Add Competitor</h3>
          {[{k:"name",l:"Name",p:"Brand"},{k:"handle",l:"Handle",p:"@brand"},{k:"followers",l:"Followers",p:"150000"},{k:"engagement",l:"Engagement %",p:"4.5"},{k:"views30d",l:"Views (30d)",p:"3000000"}].map(f => (
            <Input key={f.k} label={f.l} value={newComp[f.k]} onChange={e => setNewComp(prev => ({...prev, [f.k]: e.target.value}))} placeholder={f.p} />
          ))}
          <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
            <button onClick={() => setAddCompModal(false)} style={{ flex: 1, padding: "11px", borderRadius: 6, border: `1px solid ${T.border}`, background: "transparent", color: T.textSub, fontSize: 12, cursor: "pointer", fontFamily: "'Söhne', 'Helvetica Neue', sans-serif" }}>Cancel</button>
            <button onClick={() => {
              if (c && newComp.name) {
                c.competitors.push({ name: newComp.name, handle: newComp.handle, followers: parseInt(newComp.followers)||0, engagement: parseFloat(newComp.engagement)||0, views30d: parseInt(newComp.views30d)||0 });
                setNewComp({ name: "", handle: "", followers: "", engagement: "", views30d: "" });
                setAddCompModal(false);
              }
            }} style={{ flex: 1, padding: "11px", borderRadius: 6, border: "none", background: T.text, color: T.bg, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "'Söhne', 'Helvetica Neue', sans-serif" }}>Add</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── App ─────────────────────────────────────────────────────────────────────
export default function CCAccelerator() {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(INITIAL_USERS);

  if (!user) return <AuthScreen onLogin={setUser} users={users} setUsers={setUsers} />;

  if (user.role === "client") {
    const client = DEMO_CLIENTS.find(c => c.id === user.clientId);
    if (client) return <ClientDashboard client={client} onLogout={() => setUser(null)} />;
  }

  return <AgencyDashboard onLogout={() => setUser(null)} userName={user.name} />;
}
