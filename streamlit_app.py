import streamlit as st

st.set_page_config(
    page_title="Tommy Melillo",
    page_icon="📸",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# ── Custom CSS ─────────────────────────────────────────────────────────────────
st.markdown("""
<style>
/* Hide Streamlit chrome */
#MainMenu, footer, header {visibility: hidden;}
[data-testid="stSidebarNav"] {display: none;}

/* Global */
body, .stApp {
    background-color: #0e0e0e;
    color: #f0f0f0;
    font-family: 'Georgia', serif;
}

/* Hero */
.hero-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 80px 20px 60px;
    text-align: center;
}
.hero-name {
    font-size: clamp(3rem, 8vw, 6rem);
    font-weight: 300;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: #f0f0f0;
    margin: 0;
    line-height: 1.1;
}
.hero-tagline {
    font-size: 1.1rem;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: #888;
    margin-top: 18px;
    font-family: 'Helvetica Neue', sans-serif;
}
.hero-divider {
    width: 60px;
    height: 1px;
    background: #555;
    margin: 30px auto;
}

/* Nav */
.nav-bar {
    display: flex;
    justify-content: center;
    gap: 40px;
    padding: 16px 0 30px;
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.75rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
}
.nav-bar a {
    color: #aaa;
    text-decoration: none;
    transition: color 0.2s;
}
.nav-bar a:hover { color: #fff; }

/* Section headings */
.section-title {
    text-align: center;
    font-size: 0.7rem;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: #666;
    font-family: 'Helvetica Neue', sans-serif;
    margin-bottom: 40px;
}

/* About */
.about-text {
    max-width: 640px;
    margin: 0 auto;
    font-size: 1.05rem;
    line-height: 1.9;
    color: #ccc;
    text-align: center;
}

/* Gallery placeholder */
.photo-placeholder {
    background: #1a1a1a;
    border: 1px dashed #333;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    aspect-ratio: 3/2;
    color: #444;
    font-size: 0.8rem;
    letter-spacing: 0.1em;
    font-family: 'Helvetica Neue', sans-serif;
}

/* Contact */
.contact-link {
    display: inline-block;
    color: #aaa;
    text-decoration: none;
    font-family: 'Helvetica Neue', sans-serif;
    font-size: 0.8rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    border-bottom: 1px solid #333;
    padding-bottom: 2px;
    margin: 0 16px;
    transition: color 0.2s, border-color 0.2s;
}
.contact-link:hover { color: #fff; border-color: #fff; }

hr.section-sep {
    border: none;
    border-top: 1px solid #1e1e1e;
    margin: 60px auto;
    max-width: 200px;
}
</style>
""", unsafe_allow_html=True)

# ── Config (edit these to personalise) ────────────────────────────────────────
from config import SITE_CONFIG

cfg = SITE_CONFIG

# ── Hero ───────────────────────────────────────────────────────────────────────
st.markdown(f"""
<div class="hero-container">
    <p class="hero-name">{cfg['name']}</p>
    <div class="hero-divider"></div>
    <p class="hero-tagline">{cfg['tagline']}</p>
</div>
""", unsafe_allow_html=True)

# ── Nav links (anchor-based) ───────────────────────────────────────────────────
st.markdown("""
<div class="nav-bar">
  <a href="#work">Work</a>
  <a href="#about">About</a>
  <a href="#contact">Contact</a>
</div>
""", unsafe_allow_html=True)

# ═══════════════════════════════════════════════════════════════════════════════
# WORK / GALLERY
# ═══════════════════════════════════════════════════════════════════════════════
st.markdown('<div id="work"></div>', unsafe_allow_html=True)
st.markdown('<p class="section-title">Work</p>', unsafe_allow_html=True)

from gallery import render_gallery
render_gallery(cfg["gallery_folder"], cfg["gallery_columns"])

st.markdown('<hr class="section-sep">', unsafe_allow_html=True)

# ═══════════════════════════════════════════════════════════════════════════════
# ABOUT
# ═══════════════════════════════════════════════════════════════════════════════
st.markdown('<div id="about"></div>', unsafe_allow_html=True)
st.markdown('<p class="section-title">About</p>', unsafe_allow_html=True)

# Optional portrait
import os
from pathlib import Path
about_dir = Path(cfg["about_image_folder"])
portrait_files = sorted(about_dir.glob("*.[jpJP][pnPN][gG]*")) + \
                 sorted(about_dir.glob("*.webp")) + \
                 sorted(about_dir.glob("*.WEBP"))

if portrait_files:
    col_l, col_c, col_r = st.columns([1, 1.2, 1])
    with col_c:
        st.image(str(portrait_files[0]), use_container_width=True)
    st.markdown("<br>", unsafe_allow_html=True)

st.markdown(f'<p class="about-text">{cfg["bio"]}</p>', unsafe_allow_html=True)

st.markdown('<hr class="section-sep">', unsafe_allow_html=True)

# ═══════════════════════════════════════════════════════════════════════════════
# CONTACT
# ═══════════════════════════════════════════════════════════════════════════════
st.markdown('<div id="contact"></div>', unsafe_allow_html=True)
st.markdown('<p class="section-title">Contact</p>', unsafe_allow_html=True)

contact_html = '<div style="text-align:center;padding:20px 0 60px;">'
if cfg.get("email"):
    contact_html += f'<a class="contact-link" href="mailto:{cfg["email"]}">Email</a>'
if cfg.get("instagram"):
    contact_html += f'<a class="contact-link" href="https://instagram.com/{cfg["instagram"].lstrip("@")}" target="_blank">Instagram</a>'
if cfg.get("linkedin"):
    contact_html += f'<a class="contact-link" href="{cfg["linkedin"]}" target="_blank">LinkedIn</a>'
if cfg.get("twitter"):
    contact_html += f'<a class="contact-link" href="https://twitter.com/{cfg["twitter"].lstrip("@")}" target="_blank">Twitter</a>'
contact_html += "</div>"
st.markdown(contact_html, unsafe_allow_html=True)
