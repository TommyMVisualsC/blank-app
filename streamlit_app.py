import streamlit as st
from pathlib import Path
from PIL import Image
import os

# ─────────────────────────────────────────────
#  SITE CONFIGURATION  ← Edit everything here
# ─────────────────────────────────────────────
NAME = "Tommy Melillo"
TAGLINE = "Visual Storyteller · Photographer · Creative Director"
ABOUT_TEXT = """
I'm Tommy — a visual artist obsessed with light, mood, and the moments between moments.
From editorial shoots to cinematic short films, I craft images that feel as alive as the
stories behind them.

Based in [Your City]. Available worldwide.
"""

# Social / contact links (leave blank "" to hide)
INSTAGRAM = "https://instagram.com/tommymvisuals"
EMAIL = "tommy@example.com"
BEHANCE = ""
LINKEDIN = ""

# ─────────────────────────────────────────────
#  PORTFOLIO GALLERY
#  Add your photos to the images/portfolio/ folder,
#  then list them below with a title and category.
#
#  Categories can be anything you like —
#  they become the filter buttons at the top.
# ─────────────────────────────────────────────
PORTFOLIO = [
    # {"file": "images/portfolio/photo1.jpg", "title": "Golden Hour",     "category": "Portrait"},
    # {"file": "images/portfolio/photo2.jpg", "title": "City Lights",     "category": "Urban"},
    # {"file": "images/portfolio/photo3.jpg", "title": "Campaign 2024",   "category": "Editorial"},
    # {"file": "images/portfolio/bts1.jpg",   "title": "Behind the Lens", "category": "Behind the Scenes"},
]

# ─────────────────────────────────────────────
#  ABOUT PHOTO  (optional)
#  Drop a headshot at images/about/headshot.jpg
# ─────────────────────────────────────────────
HEADSHOT_PATH = "images/about/headshot.jpg"

# ─────────────────────────────────────────────
#  STYLING
# ─────────────────────────────────────────────
st.set_page_config(
    page_title=f"{NAME} — Portfolio",
    page_icon="📷",
    layout="wide",
    initial_sidebar_state="collapsed",
)

st.markdown("""
<style>
  /* ── Global ── */
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&family=Playfair+Display:ital,wght@0,700;1,400&display=swap');

  html, body, [class*="css"] {
    font-family: 'Inter', sans-serif;
    background-color: #0a0a0a;
    color: #e8e8e8;
  }

  /* Hide Streamlit chrome */
  #MainMenu, footer, header { visibility: hidden; }
  .block-container { padding: 0 !important; max-width: 100% !important; }
  section[data-testid="stSidebar"] { display: none; }

  /* ── Navigation ── */
  .nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24px 60px;
    position: sticky;
    top: 0;
    background: rgba(10,10,10,0.92);
    backdrop-filter: blur(12px);
    z-index: 100;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .nav-logo {
    font-family: 'Playfair Display', serif;
    font-size: 1.4rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    color: #fff;
  }
  .nav-links a {
    color: #aaa;
    text-decoration: none;
    margin-left: 36px;
    font-size: 0.85rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: #fff; }

  /* ── Hero ── */
  .hero {
    min-height: 88vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    padding: 0 60px;
    background: linear-gradient(135deg, #0a0a0a 0%, #111 100%);
    position: relative;
    overflow: hidden;
  }
  .hero::before {
    content: '';
    position: absolute;
    top: -200px; right: -200px;
    width: 600px; height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%);
    pointer-events: none;
  }
  .hero-eyebrow {
    font-size: 0.78rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #888;
    margin-bottom: 20px;
  }
  .hero-name {
    font-family: 'Playfair Display', serif;
    font-size: clamp(3.5rem, 8vw, 7rem);
    font-weight: 700;
    line-height: 1.0;
    color: #fff;
    margin-bottom: 24px;
  }
  .hero-tagline {
    font-size: 1.1rem;
    color: #888;
    font-weight: 300;
    max-width: 500px;
    line-height: 1.7;
  }
  .hero-cta {
    display: inline-block;
    margin-top: 44px;
    padding: 14px 36px;
    border: 1px solid rgba(255,255,255,0.25);
    color: #fff;
    font-size: 0.82rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    text-decoration: none;
    border-radius: 2px;
    transition: background 0.2s, border-color 0.2s;
  }
  .hero-cta:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.5); }

  /* ── Section wrapper ── */
  .section { padding: 100px 60px; }
  .section-label {
    font-size: 0.72rem;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: #555;
    margin-bottom: 14px;
  }
  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 700;
    color: #fff;
    margin-bottom: 60px;
  }
  .divider { border: none; border-top: 1px solid rgba(255,255,255,0.07); margin: 0; }

  /* ── About ── */
  .about-text {
    font-size: 1.1rem;
    line-height: 1.9;
    color: #aaa;
    max-width: 600px;
    font-weight: 300;
  }

  /* ── Gallery filters ── */
  .filter-bar { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 40px; }
  .filter-btn {
    padding: 8px 22px;
    border: 1px solid rgba(255,255,255,0.15);
    border-radius: 2px;
    background: transparent;
    color: #888;
    font-size: 0.78rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
  }
  .filter-btn.active, .filter-btn:hover {
    background: rgba(255,255,255,0.08);
    color: #fff;
    border-color: rgba(255,255,255,0.35);
  }

  /* ── Portfolio grid ── */
  .portfolio-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 4px;
  }
  .portfolio-item {
    position: relative;
    overflow: hidden;
    aspect-ratio: 4/3;
    cursor: pointer;
    background: #111;
  }
  .portfolio-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
    display: block;
  }
  .portfolio-item:hover img { transform: scale(1.05); }
  .portfolio-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%);
    opacity: 0;
    transition: opacity 0.3s;
    display: flex;
    align-items: flex-end;
    padding: 20px;
  }
  .portfolio-item:hover .portfolio-overlay { opacity: 1; }
  .portfolio-overlay-title {
    font-size: 0.95rem;
    font-weight: 600;
    color: #fff;
  }
  .portfolio-overlay-cat {
    font-size: 0.72rem;
    color: #aaa;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-top: 4px;
  }

  /* ── Empty gallery placeholder ── */
  .gallery-placeholder {
    border: 1px dashed rgba(255,255,255,0.12);
    border-radius: 4px;
    padding: 80px 40px;
    text-align: center;
    color: #444;
  }
  .gallery-placeholder .icon { font-size: 3rem; margin-bottom: 20px; }
  .gallery-placeholder p { font-size: 0.9rem; line-height: 1.8; }
  .gallery-placeholder code {
    background: rgba(255,255,255,0.06);
    padding: 2px 8px;
    border-radius: 3px;
    color: #777;
    font-size: 0.82rem;
  }

  /* ── Contact ── */
  .contact-grid { display: flex; gap: 40px; flex-wrap: wrap; }
  .contact-link {
    display: flex;
    align-items: center;
    gap: 12px;
    color: #888;
    text-decoration: none;
    font-size: 0.9rem;
    letter-spacing: 0.05em;
    transition: color 0.2s;
    padding: 16px 0;
    border-bottom: 1px solid rgba(255,255,255,0.07);
  }
  .contact-link:hover { color: #fff; }
  .contact-icon { font-size: 1.1rem; width: 24px; text-align: center; }

  /* ── Footer ── */
  .footer {
    padding: 40px 60px;
    border-top: 1px solid rgba(255,255,255,0.06);
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: #444;
    font-size: 0.78rem;
    letter-spacing: 0.05em;
  }

  /* ── Responsive ── */
  @media (max-width: 768px) {
    .nav, .hero, .section, .footer { padding-left: 24px; padding-right: 24px; }
    .hero { min-height: 70vh; }
    .contact-grid { flex-direction: column; gap: 0; }
  }
</style>
""", unsafe_allow_html=True)


# ─────────────────────────────────────────────
#  NAV
# ─────────────────────────────────────────────
nav_links = ""
if EMAIL:
    nav_links += f'<a href="mailto:{EMAIL}">Contact</a>'

st.markdown(f"""
<nav class="nav">
  <div class="nav-logo">{NAME}</div>
  <div class="nav-links">
    <a href="#work">Work</a>
    <a href="#about">About</a>
    {nav_links}
  </div>
</nav>
""", unsafe_allow_html=True)


# ─────────────────────────────────────────────
#  HERO
# ─────────────────────────────────────────────
first_name = NAME.split()[0]
last_name = " ".join(NAME.split()[1:])

st.markdown(f"""
<section class="hero" id="home">
  <p class="hero-eyebrow">Portfolio</p>
  <h1 class="hero-name">{first_name}<br>{last_name}</h1>
  <p class="hero-tagline">{TAGLINE}</p>
  <a href="#work" class="hero-cta">View Work</a>
</section>
<hr class="divider">
""", unsafe_allow_html=True)


# ─────────────────────────────────────────────
#  PORTFOLIO GALLERY
# ─────────────────────────────────────────────
st.markdown('<div class="section" id="work">', unsafe_allow_html=True)
st.markdown('<p class="section-label">Selected Work</p>', unsafe_allow_html=True)
st.markdown('<h2 class="section-title">Portfolio</h2>', unsafe_allow_html=True)

# Also auto-discover any images placed in images/portfolio/ not yet in PORTFOLIO list
discovered = []
portfolio_dir = Path("images/portfolio")
if portfolio_dir.exists():
    known_files = {p["file"] for p in PORTFOLIO}
    for ext in ("*.jpg", "*.jpeg", "*.png", "*.webp", "*.JPG", "*.JPEG", "*.PNG"):
        for img_path in sorted(portfolio_dir.glob(ext)):
            if str(img_path) not in known_files:
                discovered.append({
                    "file": str(img_path),
                    "title": img_path.stem.replace("_", " ").replace("-", " ").title(),
                    "category": "Portfolio",
                })

all_photos = PORTFOLIO + discovered

if all_photos:
    # Category filter
    categories = ["All"] + sorted({p["category"] for p in all_photos})
    selected_cat = st.selectbox(
        "Filter by category",
        categories,
        label_visibility="collapsed",
        key="cat_filter",
    )
    filtered = all_photos if selected_cat == "All" else [p for p in all_photos if p["category"] == selected_cat]

    # Render grid — 3 columns
    cols_per_row = 3
    for i in range(0, len(filtered), cols_per_row):
        cols = st.columns(cols_per_row, gap="small")
        for j, photo in enumerate(filtered[i : i + cols_per_row]):
            with cols[j]:
                img_path = Path(photo["file"])
                if img_path.exists():
                    img = Image.open(img_path)
                    st.image(img, use_container_width=True, caption=photo["title"])
                else:
                    st.markdown(
                        f'<div style="background:#111;padding:40px;text-align:center;color:#444;border:1px dashed rgba(255,255,255,0.1)">'
                        f'<div style="font-size:2rem">🖼️</div>'
                        f'<div style="font-size:0.8rem;margin-top:8px">{photo["title"]}</div>'
                        f'<div style="font-size:0.7rem;color:#333;margin-top:4px">{photo["file"]}</div>'
                        f'</div>',
                        unsafe_allow_html=True,
                    )
else:
    st.markdown("""
    <div class="gallery-placeholder">
      <div class="icon">📷</div>
      <p>
        <strong style="color:#666">Your portfolio is ready for photos!</strong><br><br>
        <strong>Option A — Auto-discover:</strong> Drop photos into <code>images/portfolio/</code> and they'll appear automatically.<br><br>
        <strong>Option B — Manual control:</strong> Open <code>streamlit_app.py</code> and add entries to the
        <code>PORTFOLIO</code> list with a file path, title, and category.<br><br>
        Supported formats: JPG, JPEG, PNG, WEBP
      </p>
    </div>
    """, unsafe_allow_html=True)

st.markdown("</div>", unsafe_allow_html=True)
st.markdown('<hr class="divider">', unsafe_allow_html=True)


# ─────────────────────────────────────────────
#  ABOUT
# ─────────────────────────────────────────────
st.markdown('<div class="section" id="about">', unsafe_allow_html=True)
st.markdown('<p class="section-label">About</p>', unsafe_allow_html=True)
st.markdown('<h2 class="section-title">The Story</h2>', unsafe_allow_html=True)

headshot_path = Path(HEADSHOT_PATH)
if headshot_path.exists():
    col1, col2 = st.columns([1, 1], gap="large")
    with col1:
        st.image(Image.open(headshot_path), use_container_width=True)
    with col2:
        st.markdown(f'<p class="about-text">{ABOUT_TEXT.strip()}</p>', unsafe_allow_html=True)
else:
    col1, col2 = st.columns([2, 3], gap="large")
    with col1:
        st.markdown(
            '<div style="background:#111;aspect-ratio:3/4;display:flex;align-items:center;justify-content:center;'
            'color:#333;font-size:0.8rem;border:1px dashed rgba(255,255,255,0.08);">'
            'Drop headshot at<br>images/about/headshot.jpg</div>',
            unsafe_allow_html=True,
        )
    with col2:
        st.markdown(f'<p class="about-text">{ABOUT_TEXT.strip()}</p>', unsafe_allow_html=True)

st.markdown("</div>", unsafe_allow_html=True)
st.markdown('<hr class="divider">', unsafe_allow_html=True)


# ─────────────────────────────────────────────
#  CONTACT
# ─────────────────────────────────────────────
st.markdown('<div class="section" id="contact">', unsafe_allow_html=True)
st.markdown('<p class="section-label">Get in Touch</p>', unsafe_allow_html=True)
st.markdown('<h2 class="section-title">Let\'s Create Together</h2>', unsafe_allow_html=True)

contact_items = []
if EMAIL:
    contact_items.append(("✉️", "Email", f"mailto:{EMAIL}", EMAIL))
if INSTAGRAM:
    contact_items.append(("📷", "Instagram", INSTAGRAM, "@tommymvisuals"))
if BEHANCE:
    contact_items.append(("🎨", "Behance", BEHANCE, "View on Behance"))
if LINKEDIN:
    contact_items.append(("💼", "LinkedIn", LINKEDIN, "Connect on LinkedIn"))

if contact_items:
    cols = st.columns(min(len(contact_items), 3), gap="large")
    for i, (icon, label, href, display) in enumerate(contact_items):
        with cols[i % 3]:
            st.markdown(
                f'<a class="contact-link" href="{href}" target="_blank">'
                f'<span class="contact-icon">{icon}</span>'
                f'<div><div style="font-size:0.7rem;color:#555;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:3px">{label}</div>'
                f'<div style="color:#ccc">{display}</div></div></a>',
                unsafe_allow_html=True,
            )

st.markdown("</div>", unsafe_allow_html=True)


# ─────────────────────────────────────────────
#  FOOTER
# ─────────────────────────────────────────────
st.markdown(f"""
<footer class="footer">
  <span>© 2026 {NAME}</span>
  <span>All rights reserved</span>
</footer>
""", unsafe_allow_html=True)
