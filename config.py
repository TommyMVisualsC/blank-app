"""
Portfolio configuration for Tommy Melillo.
Edit this file to personalise every part of the site.
"""

SITE_CONFIG = {
    # ── Identity ──────────────────────────────────────────────────────────────
    "name": "Tommy Melillo",
    "tagline": "Photographer · Visual Artist",

    # ── Bio (shown in the About section) ─────────────────────────────────────
    "bio": (
        "Based in [City], Tommy Melillo captures the world through an intimate lens — "
        "drawn to the interplay of light, texture, and the quiet moments between. "
        "His work spans portraiture, street, and landscape photography."
    ),

    # ── Contact / Social ──────────────────────────────────────────────────────
    # Leave a value as "" to hide that link.
    "email":     "tommy@example.com",
    "instagram": "@tommymelillo",
    "linkedin":  "",          # full URL, e.g. "https://linkedin.com/in/tommy"
    "twitter":   "",          # handle, e.g. "@tommy"

    # ── Gallery ───────────────────────────────────────────────────────────────
    # Drop your photos into this folder — they will appear automatically.
    "gallery_folder":  "images/gallery",
    "gallery_columns": 3,        # 1 · 2 · 3 · 4

    # ── About photo ───────────────────────────────────────────────────────────
    # Drop a single portrait photo into this folder.
    "about_image_folder": "images/about",
}
