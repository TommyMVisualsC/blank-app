# Adding Photos to Your Portfolio

## Quickest way — just drop files in

Put your photos in the `images/portfolio/` folder.
They'll show up automatically — no code editing needed.

```
images/
  portfolio/
    shoot1.jpg        ← appears as "Shoot1"
    golden_hour.jpg   ← appears as "Golden Hour"
    city-lights.png   ← appears as "City Lights"
  about/
    headshot.jpg      ← your profile photo in the About section
```

Supported formats: **JPG, JPEG, PNG, WEBP**

---

## More control — titles & categories

Open `streamlit_app.py` and find the `PORTFOLIO` list near the top.
Uncomment (remove the `#`) and fill in your entries:

```python
PORTFOLIO = [
    {"file": "images/portfolio/golden_hour.jpg", "title": "Golden Hour",   "category": "Portrait"},
    {"file": "images/portfolio/campaign24.jpg",  "title": "Campaign 2024", "category": "Editorial"},
    {"file": "images/portfolio/street.jpg",      "title": "Late Night",    "category": "Urban"},
]
```

Categories become the filter buttons at the top of the gallery.
Use whatever categories make sense for your work.

---

## Editing your bio & links

At the top of `streamlit_app.py`, update:

```python
TAGLINE    = "Your tagline here"
ABOUT_TEXT = "Your bio here"
INSTAGRAM  = "https://instagram.com/yourhandle"
EMAIL      = "you@example.com"
```
