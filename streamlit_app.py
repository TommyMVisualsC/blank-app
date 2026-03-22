import streamlit as st
import json
from datetime import datetime, date, timedelta
import uuid

# ─────────────────────────────────────────────
#  Page config
# ─────────────────────────────────────────────
st.set_page_config(
    page_title="Iona School Organizer",
    page_icon="📚",
    layout="wide",
    initial_sidebar_state="expanded",
)

# ─────────────────────────────────────────────
#  Iona brand colours
# ─────────────────────────────────────────────
IONA_MAROON = "#8B1A1A"
IONA_GOLD   = "#C9A84C"

CUSTOM_CSS = f"""
<style>
    /* ── Global ── */
    .stApp {{ background-color: #f8f5f0; }}

    /* ── Sidebar ── */
    [data-testid="stSidebar"] {{
        background: linear-gradient(180deg, {IONA_MAROON} 0%, #5a1010 100%);
    }}
    [data-testid="stSidebar"] * {{ color: #fff !important; }}
    [data-testid="stSidebar"] .stButton>button {{
        background: {IONA_GOLD};
        color: #1a1a1a !important;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        width: 100%;
        margin: 2px 0;
    }}
    [data-testid="stSidebar"] .stButton>button:hover {{
        background: #e0b95a;
    }}

    /* ── Cards ── */
    .card {{
        background: white;
        border-radius: 12px;
        padding: 1.2rem 1.5rem;
        box-shadow: 0 2px 8px rgba(0,0,0,.08);
        margin-bottom: 1rem;
    }}
    .card-header {{
        font-size: 1.1rem;
        font-weight: 700;
        color: {IONA_MAROON};
        margin-bottom: .6rem;
        border-bottom: 2px solid {IONA_GOLD};
        padding-bottom: .4rem;
    }}

    /* ── Todo items ── */
    .todo-item {{
        display: flex;
        align-items: center;
        padding: 6px 0;
        border-bottom: 1px solid #f0ebe4;
    }}
    .todo-done {{ text-decoration: line-through; color: #aaa; }}
    .priority-high   {{ border-left: 4px solid #e74c3c; padding-left: 8px; }}
    .priority-medium {{ border-left: 4px solid #f39c12; padding-left: 8px; }}
    .priority-low    {{ border-left: 4px solid #27ae60; padding-left: 8px; }}

    /* ── Calendar event chips ── */
    .event-chip {{
        background: {IONA_MAROON};
        color: white;
        border-radius: 20px;
        padding: 2px 10px;
        font-size: .8rem;
        margin: 2px;
        display: inline-block;
    }}
    .event-chip.homework {{ background: #2980b9; }}
    .event-chip.exam     {{ background: #c0392b; }}
    .event-chip.social   {{ background: #8e44ad; }}
    .event-chip.reminder {{ background: #16a085; }}

    /* ── Login ── */
    .login-box {{
        max-width: 420px;
        margin: 4rem auto;
        background: white;
        padding: 2.5rem;
        border-radius: 16px;
        box-shadow: 0 4px 24px rgba(0,0,0,.12);
        text-align: center;
    }}
    .login-title {{
        font-size: 1.8rem;
        font-weight: 800;
        color: {IONA_MAROON};
        margin-bottom: .3rem;
    }}
    .login-sub {{ color: #666; margin-bottom: 1.5rem; }}
    .sso-btn {{
        display: block;
        background: {IONA_MAROON};
        color: white !important;
        text-align: center;
        padding: 12px 24px;
        border-radius: 8px;
        font-weight: 600;
        text-decoration: none;
        font-size: 1rem;
        margin: .5rem 0;
        border: none;
        cursor: pointer;
        width: 100%;
    }}
    .sso-btn:hover {{ background: #6a1010; }}
    .upahead-btn {{
        display: block;
        background: #1a1a2e;
        color: white !important;
        text-align: center;
        padding: 12px 24px;
        border-radius: 8px;
        font-weight: 600;
        text-decoration: none;
        font-size: 1rem;
        margin: .5rem 0;
    }}

    /* ── Upahead embed panel ── */
    .upahead-panel {{
        background: #1a1a2e;
        border-radius: 12px;
        padding: 1.5rem;
        color: white;
        text-align: center;
    }}

    /* ── Headings ── */
    h1, h2, h3 {{ color: {IONA_MAROON}; }}
    .stTabs [data-baseweb="tab"] {{ font-weight: 600; }}
    .stTabs [aria-selected="true"] {{
        color: {IONA_MAROON};
        border-bottom-color: {IONA_MAROON};
    }}
</style>
"""
st.markdown(CUSTOM_CSS, unsafe_allow_html=True)

# ─────────────────────────────────────────────
#  Session-state defaults
# ─────────────────────────────────────────────
def _init():
    defaults = {
        "logged_in":    False,
        "username":     "",
        "active_tab":   "Dashboard",
        "todos": [
            {"id": str(uuid.uuid4()), "text": "Read Chapter 5 – Biology",  "done": False, "priority": "High",   "due": str(date.today()), "subject": "Biology"},
            {"id": str(uuid.uuid4()), "text": "Math problem set 3",        "done": False, "priority": "Medium", "due": str(date.today() + timedelta(days=2)), "subject": "Math"},
            {"id": str(uuid.uuid4()), "text": "Essay outline – English",   "done": True,  "priority": "Low",    "due": str(date.today() - timedelta(days=1)), "subject": "English"},
        ],
        "events": [
            {"id": str(uuid.uuid4()), "title": "Biology Exam",        "date": str(date.today() + timedelta(days=3)),  "type": "exam",     "notes": "Chapters 1-6"},
            {"id": str(uuid.uuid4()), "title": "Math Homework Due",   "date": str(date.today() + timedelta(days=2)),  "type": "homework", "notes": "Problem set 3"},
            {"id": str(uuid.uuid4()), "title": "Club Meeting",        "date": str(date.today() + timedelta(days=5)),  "type": "social",   "notes": "Room 204"},
            {"id": str(uuid.uuid4()), "title": "Project Presentation","date": str(date.today() + timedelta(days=7)),  "type": "exam",     "notes": "History group project"},
            {"id": str(uuid.uuid4()), "title": "Study Group",         "date": str(date.today() + timedelta(days=1)),  "type": "reminder", "notes": "Library 3pm"},
        ],
    }
    for k, v in defaults.items():
        if k not in st.session_state:
            st.session_state[k] = v

_init()

# ─────────────────────────────────────────────
#  Helpers
# ─────────────────────────────────────────────
EVENT_COLORS = {"exam": "#c0392b", "homework": "#2980b9", "social": "#8e44ad", "reminder": "#16a085"}
PRIORITY_ORDER = {"High": 0, "Medium": 1, "Low": 2}

def render_chip(label, etype="default"):
    css_class = f"event-chip {etype}"
    return f'<span class="{css_class}">{label}</span>'

def days_until(d: str) -> int:
    return (date.fromisoformat(d) - date.today()).days

# ─────────────────────────────────────────────
#  LOGIN PAGE
# ─────────────────────────────────────────────
def login_page():
    st.markdown("""
    <div class="login-box">
        <div class="login-title">📚 Iona School Organizer</div>
        <div class="login-sub">Stay on top of your studies</div>
    </div>
    """, unsafe_allow_html=True)

    col_l, col_c, col_r = st.columns([1, 2, 1])
    with col_c:
        st.markdown("#### Sign in")

        login_method = st.radio(
            "Login method",
            ["Iona OneLogin (SSO)", "Demo / Guest"],
            horizontal=True,
            label_visibility="collapsed",
        )

        if login_method == "Iona OneLogin (SSO)":
            st.info(
                "**Iona OneLogin** — Click the button below to authenticate "
                "via your Iona College SSO credentials.",
                icon="🔑",
            )
            # In production this would be an OAuth/SAML redirect to Iona's IdP.
            # We simulate SSO success here.
            st.markdown(
                '<a href="https://iona.onelogin.com/login" target="_blank" '
                'style="display:block;background:#8B1A1A;color:white;text-align:center;'
                'padding:12px;border-radius:8px;font-weight:600;text-decoration:none;'
                'margin:.5rem 0;">🏫 Sign in with Iona OneLogin</a>',
                unsafe_allow_html=True,
            )
            st.caption("After authenticating, enter your username below to continue in this demo.")
            username = st.text_input("Iona username (e.g. jsmith24)", placeholder="jsmith24")
            if st.button("Continue →", use_container_width=True):
                if username.strip():
                    st.session_state["logged_in"] = True
                    st.session_state["username"] = username.strip()
                    st.rerun()
                else:
                    st.error("Please enter your Iona username.")

        else:
            username = st.text_input("Display name", placeholder="Your name")
            if st.button("Enter as Guest →", use_container_width=True):
                name = username.strip() or "Guest"
                st.session_state["logged_in"] = True
                st.session_state["username"] = name
                st.rerun()

# ─────────────────────────────────────────────
#  SIDEBAR
# ─────────────────────────────────────────────
def sidebar():
    with st.sidebar:
        st.markdown(f"## 📚 Iona Organizer")
        st.markdown(f"👋 **{st.session_state['username']}**")
        st.divider()

        nav_items = {
            "Dashboard":  "🏠",
            "Calendar":   "📅",
            "To-Do List": "✅",
            "Upahead":    "🚀",
        }
        for tab, icon in nav_items.items():
            if st.button(f"{icon}  {tab}", key=f"nav_{tab}"):
                st.session_state["active_tab"] = tab
                st.rerun()

        st.divider()
        pending = sum(1 for t in st.session_state["todos"] if not t["done"])
        upcoming = sum(1 for e in st.session_state["events"] if 0 <= days_until(e["date"]) <= 7)
        st.metric("Pending tasks", pending)
        st.metric("Events this week", upcoming)

        st.divider()
        if st.button("🚪  Sign out"):
            st.session_state["logged_in"] = False
            st.rerun()

# ─────────────────────────────────────────────
#  DASHBOARD
# ─────────────────────────────────────────────
def dashboard():
    st.title("🏠 Dashboard")
    st.caption(f"Today is {date.today().strftime('%A, %B %d %Y')}")

    # ── Stats row ──
    col1, col2, col3, col4 = st.columns(4)
    pending   = [t for t in st.session_state["todos"] if not t["done"]]
    high_pri  = [t for t in pending if t["priority"] == "High"]
    overdue   = [t for t in pending if days_until(t["due"]) < 0]
    upcoming  = [e for e in st.session_state["events"] if 0 <= days_until(e["date"]) <= 7]

    col1.metric("📋 Pending Tasks",  len(pending))
    col2.metric("🔴 High Priority",  len(high_pri))
    col3.metric("⚠️ Overdue",        len(overdue))
    col4.metric("📅 Events (7 days)", len(upcoming))

    st.divider()
    left, right = st.columns([1, 1])

    # ── Upcoming tasks ──
    with left:
        st.markdown('<div class="card-header">📋 Upcoming Tasks</div>', unsafe_allow_html=True)
        sorted_todos = sorted(pending, key=lambda t: (PRIORITY_ORDER.get(t["priority"], 2), t["due"]))
        if not sorted_todos:
            st.success("All tasks complete! 🎉")
        for t in sorted_todos[:5]:
            d = days_until(t["due"])
            due_label = "Today" if d == 0 else f"Tomorrow" if d == 1 else f"In {d}d" if d > 0 else f"{abs(d)}d overdue"
            color = "#e74c3c" if d < 0 else "#f39c12" if d == 0 else "#555"
            st.markdown(
                f"**{t['text']}**  \n"
                f"<small style='color:{color}'>{due_label}</small>  "
                f"<small style='color:#888'>· {t['subject']} · {t['priority']}</small>",
                unsafe_allow_html=True,
            )
            st.divider()

    # ── Upcoming events ──
    with right:
        st.markdown('<div class="card-header">📅 Upcoming Events</div>', unsafe_allow_html=True)
        sorted_events = sorted(upcoming, key=lambda e: e["date"])
        if not sorted_events:
            st.info("No events in the next 7 days.")
        for e in sorted_events:
            d = days_until(e["date"])
            due_label = "Today" if d == 0 else "Tomorrow" if d == 1 else f"In {d} days"
            color = EVENT_COLORS.get(e["type"], "#555")
            st.markdown(
                f"<span style='display:inline-block;width:12px;height:12px;"
                f"border-radius:50%;background:{color};margin-right:6px'></span>"
                f"**{e['title']}**  \n"
                f"<small style='color:#888'>{due_label} · {e['type'].capitalize()}</small>  "
                f"{'<br><small>' + e['notes'] + '</small>' if e['notes'] else ''}",
                unsafe_allow_html=True,
            )
            st.divider()

    # ── Upahead quick link ──
    st.markdown("---")
    st.markdown('<div class="card-header">🚀 Upahead – Life Timeline</div>', unsafe_allow_html=True)
    c1, c2 = st.columns([3, 1])
    with c1:
        st.markdown(
            "Plan your future milestones and stay aligned with your goals. "
            "Open **Upahead** to visualise what's coming up in your life."
        )
    with c2:
        st.markdown(
            '<a href="https://upahead.io" target="_blank" '
            'style="display:inline-block;background:#1a1a2e;color:white;'
            'padding:10px 20px;border-radius:8px;font-weight:600;text-decoration:none;">'
            '🚀 Open Upahead</a>',
            unsafe_allow_html=True,
        )

# ─────────────────────────────────────────────
#  CALENDAR
# ─────────────────────────────────────────────
def calendar_view():
    st.title("📅 Calendar")

    tab_view, tab_add = st.tabs(["📆 Monthly View", "➕ Add Event"])

    with tab_view:
        # Month navigation
        if "cal_year"  not in st.session_state: st.session_state["cal_year"]  = date.today().year
        if "cal_month" not in st.session_state: st.session_state["cal_month"] = date.today().month

        nav_l, nav_title, nav_r = st.columns([1, 4, 1])
        with nav_l:
            if st.button("◀ Prev"):
                m = st.session_state["cal_month"] - 1
                if m < 1:
                    m = 12
                    st.session_state["cal_year"] -= 1
                st.session_state["cal_month"] = m
                st.rerun()
        with nav_r:
            if st.button("Next ▶"):
                m = st.session_state["cal_month"] + 1
                if m > 12:
                    m = 1
                    st.session_state["cal_year"] += 1
                st.session_state["cal_month"] = m
                st.rerun()
        with nav_title:
            st.markdown(
                f"<h3 style='text-align:center;margin:0'>"
                f"{datetime(st.session_state['cal_year'], st.session_state['cal_month'], 1).strftime('%B %Y')}"
                f"</h3>",
                unsafe_allow_html=True,
            )

        # Build calendar grid
        year  = st.session_state["cal_year"]
        month = st.session_state["cal_month"]

        from calendar import monthcalendar
        weeks = monthcalendar(year, month)

        events_by_date = {}
        for e in st.session_state["events"]:
            events_by_date.setdefault(e["date"], []).append(e)
        todos_by_date = {}
        for t in st.session_state["todos"]:
            todos_by_date.setdefault(t["due"], []).append(t)

        day_names = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        cols = st.columns(7)
        for i, d in enumerate(day_names):
            cols[i].markdown(f"<div style='text-align:center;font-weight:700;color:#8B1A1A'>{d}</div>", unsafe_allow_html=True)

        for week in weeks:
            cols = st.columns(7)
            for i, day in enumerate(week):
                with cols[i]:
                    if day == 0:
                        st.markdown("<div style='height:90px'></div>", unsafe_allow_html=True)
                        continue
                    day_str   = f"{year}-{month:02d}-{day:02d}"
                    is_today  = day_str == str(date.today())
                    bg        = "#8B1A1A" if is_today else "#fff"
                    fc        = "#fff"    if is_today else "#333"
                    day_evts  = events_by_date.get(day_str, [])
                    day_todos = [t for t in todos_by_date.get(day_str, []) if not t["done"]]

                    chips = "".join(
                        f"<div style='background:{EVENT_COLORS.get(e['type'],'#555')};color:white;"
                        f"border-radius:4px;font-size:.6rem;padding:1px 4px;margin:1px 0;"
                        f"overflow:hidden;white-space:nowrap;text-overflow:ellipsis'>"
                        f"{e['title'][:14]}</div>"
                        for e in day_evts[:2]
                    )
                    todo_dot = (
                        f"<span style='background:#f39c12;color:white;border-radius:10px;"
                        f"font-size:.6rem;padding:1px 5px'>{len(day_todos)} task{'s' if len(day_todos)!=1 else ''}</span>"
                        if day_todos else ""
                    )
                    st.markdown(
                        f"<div style='border:1px solid #e0d8d0;border-radius:8px;padding:4px;min-height:80px;"
                        f"background:{bg};color:{fc}'>"
                        f"<div style='font-weight:700;font-size:.95rem'>{day}</div>"
                        f"{chips}{todo_dot}</div>",
                        unsafe_allow_html=True,
                    )

        # Event list for month
        st.markdown("---")
        st.markdown("#### Events this month")
        month_prefix = f"{year}-{month:02d}"
        month_events = sorted(
            [e for e in st.session_state["events"] if e["date"].startswith(month_prefix)],
            key=lambda e: e["date"],
        )
        if not month_events:
            st.info("No events this month.")
        for e in month_events:
            color = EVENT_COLORS.get(e["type"], "#555")
            d_obj = date.fromisoformat(e["date"])
            notes_html = f"<br><small style='color:#777'>{e['notes']}</small>" if e["notes"] else ""
            st.markdown(
                f"<span style='background:{color};color:white;border-radius:4px;"
                f"padding:2px 8px;font-size:.8rem'>{e['type'].upper()}</span> "
                f"**{e['title']}** — {d_obj.strftime('%b %d')}  "
                f"{notes_html}",
                unsafe_allow_html=True,
            )
            c1, c2 = st.columns([10, 1])
            with c2:
                if st.button("🗑", key=f"del_evt_{e['id']}"):
                    st.session_state["events"] = [x for x in st.session_state["events"] if x["id"] != e["id"]]
                    st.rerun()

    with tab_add:
        st.subheader("Add a new event")
        with st.form("add_event_form", clear_on_submit=True):
            title  = st.text_input("Event title *")
            ecol1, ecol2 = st.columns(2)
            edate  = ecol1.date_input("Date *", value=date.today())
            etype  = ecol2.selectbox("Type", ["homework", "exam", "social", "reminder"])
            notes  = st.text_area("Notes (optional)", height=80)
            if st.form_submit_button("Add Event ➕", use_container_width=True):
                if title.strip():
                    st.session_state["events"].append({
                        "id":    str(uuid.uuid4()),
                        "title": title.strip(),
                        "date":  str(edate),
                        "type":  etype,
                        "notes": notes.strip(),
                    })
                    st.success(f"Event '{title}' added!")
                    st.rerun()
                else:
                    st.error("Please enter an event title.")

# ─────────────────────────────────────────────
#  TO-DO LIST
# ─────────────────────────────────────────────
def todo_view():
    st.title("✅ To-Do List")

    tab_active, tab_done, tab_add = st.tabs(["📋 Active", "✔️ Completed", "➕ Add Task"])

    with tab_active:
        # Filters
        fc1, fc2, fc3 = st.columns(3)
        filter_subj = fc1.selectbox("Subject", ["All"] + sorted({t["subject"] for t in st.session_state["todos"]}))
        filter_pri  = fc2.selectbox("Priority", ["All", "High", "Medium", "Low"])
        sort_by     = fc3.selectbox("Sort by", ["Due date", "Priority", "Subject"])

        active = [t for t in st.session_state["todos"] if not t["done"]]
        if filter_subj != "All": active = [t for t in active if t["subject"] == filter_subj]
        if filter_pri  != "All": active = [t for t in active if t["priority"] == filter_pri]

        if sort_by == "Priority":  active.sort(key=lambda t: PRIORITY_ORDER.get(t["priority"], 2))
        elif sort_by == "Subject": active.sort(key=lambda t: t["subject"])
        else:                      active.sort(key=lambda t: t["due"])

        if not active:
            st.success("No active tasks matching the filters! 🎉")
        else:
            for t in active:
                d = days_until(t["due"])
                pri_color = {"High": "#e74c3c", "Medium": "#f39c12", "Low": "#27ae60"}.get(t["priority"], "#555")
                due_color = "#e74c3c" if d < 0 else "#f39c12" if d == 0 else "#555"
                due_label = "Today" if d == 0 else "Tomorrow" if d == 1 else f"In {d}d" if d > 0 else f"{abs(d)}d overdue"

                row1, row2 = st.columns([8, 2])
                with row1:
                    done = st.checkbox(
                        f"**{t['text']}**",
                        value=False,
                        key=f"chk_{t['id']}",
                    )
                    if done:
                        idx = next((i for i, x in enumerate(st.session_state["todos"]) if x["id"] == t["id"]), None)
                        if idx is not None:
                            st.session_state["todos"][idx]["done"] = True
                        st.rerun()
                    st.markdown(
                        f"<small>"
                        f"<span style='color:{pri_color}'>● {t['priority']}</span>  "
                        f"· <span style='color:#888'>{t['subject']}</span>  "
                        f"· <span style='color:{due_color}'>{due_label}</span>"
                        f"</small>",
                        unsafe_allow_html=True,
                    )
                with row2:
                    if st.button("🗑 Delete", key=f"del_{t['id']}"):
                        st.session_state["todos"] = [x for x in st.session_state["todos"] if x["id"] != t["id"]]
                        st.rerun()
                st.divider()

    with tab_done:
        done_tasks = [t for t in st.session_state["todos"] if t["done"]]
        if not done_tasks:
            st.info("No completed tasks yet.")
        for t in done_tasks:
            c1, c2 = st.columns([8, 2])
            with c1:
                st.markdown(f"~~{t['text']}~~ — <small style='color:#aaa'>{t['subject']}</small>", unsafe_allow_html=True)
            with c2:
                if st.button("↩ Restore", key=f"rst_{t['id']}"):
                    idx = next((i for i, x in enumerate(st.session_state["todos"]) if x["id"] == t["id"]), None)
                    if idx is not None:
                        st.session_state["todos"][idx]["done"] = False
                    st.rerun()
        if done_tasks:
            if st.button("🗑 Clear all completed", type="secondary"):
                st.session_state["todos"] = [t for t in st.session_state["todos"] if not t["done"]]
                st.rerun()

    with tab_add:
        st.subheader("Add a new task")
        with st.form("add_todo_form", clear_on_submit=True):
            text = st.text_input("Task description *")
            tc1, tc2, tc3 = st.columns(3)
            subject  = tc1.text_input("Subject", placeholder="e.g. Math")
            priority = tc2.selectbox("Priority", ["High", "Medium", "Low"])
            due      = tc3.date_input("Due date", value=date.today())
            if st.form_submit_button("Add Task ➕", use_container_width=True):
                if text.strip():
                    st.session_state["todos"].append({
                        "id":       str(uuid.uuid4()),
                        "text":     text.strip(),
                        "done":     False,
                        "priority": priority,
                        "due":      str(due),
                        "subject":  subject.strip() or "General",
                    })
                    st.success(f"Task added!")
                    st.rerun()
                else:
                    st.error("Please enter a task description.")

# ─────────────────────────────────────────────
#  UPAHEAD PANEL
# ─────────────────────────────────────────────
def upahead_view():
    st.title("🚀 Upahead – Life Planning")
    st.caption("Visualise your future milestones and sync your studies with life goals.")

    # Info + open button
    col_info, col_btn = st.columns([3, 1])
    with col_info:
        st.markdown(
            """
            **Upahead** is a timeline-based life planner that helps you see what's coming up
            — from school deadlines to life milestones. Use it alongside this organiser to
            keep the big picture in view.

            **How to use:**
            1. Click **Open Upahead** to go to [upahead.io](https://upahead.io)
            2. Create or log into your Upahead account
            3. Add milestones that matter — graduation, exams, trips, goals
            4. Come back here and add the key dates to your School Calendar
            """
        )
    with col_btn:
        st.markdown(
            '<a href="https://upahead.io" target="_blank" '
            'style="display:block;background:#1a1a2e;color:white;text-align:center;'
            'padding:14px 20px;border-radius:10px;font-weight:700;text-decoration:none;'
            'font-size:1rem;margin-top:1rem">🚀 Open Upahead</a>',
            unsafe_allow_html=True,
        )

    st.divider()

    # Embedded preview via iframe
    st.subheader("Preview")
    st.markdown(
        '<iframe src="https://upahead.io" width="100%" height="600" '
        'style="border:none;border-radius:12px;box-shadow:0 2px 12px rgba(0,0,0,.15)" '
        'sandbox="allow-scripts allow-same-origin allow-forms allow-popups">'
        '</iframe>',
        unsafe_allow_html=True,
    )

    st.divider()

    # Quick import helper – copy key dates to Calendar
    st.subheader("📥 Add Upahead Milestone to Calendar")
    st.caption("Manually sync a milestone from Upahead into your school calendar here.")
    with st.form("upahead_import", clear_on_submit=True):
        milestone = st.text_input("Milestone title")
        mc1, mc2 = st.columns(2)
        mdate = mc1.date_input("Target date", value=date.today() + timedelta(days=30))
        mtype = mc2.selectbox("Category", ["reminder", "social", "exam", "homework"])
        mnotes = st.text_area("Notes", height=60)
        if st.form_submit_button("➕ Add to Calendar", use_container_width=True):
            if milestone.strip():
                st.session_state["events"].append({
                    "id":    str(uuid.uuid4()),
                    "title": milestone.strip(),
                    "date":  str(mdate),
                    "type":  mtype,
                    "notes": mnotes.strip(),
                })
                st.success(f"Milestone '{milestone}' added to your calendar!")
            else:
                st.error("Please enter a milestone title.")

# ─────────────────────────────────────────────
#  MAIN ROUTER
# ─────────────────────────────────────────────
if not st.session_state["logged_in"]:
    login_page()
else:
    sidebar()
    tab = st.session_state["active_tab"]
    if tab == "Dashboard":
        dashboard()
    elif tab == "Calendar":
        calendar_view()
    elif tab == "To-Do List":
        todo_view()
    elif tab == "Upahead":
        upahead_view()
