"""
Gallery renderer.
Scans a folder for images and displays them in a responsive grid.
Supported formats: jpg, jpeg, png, gif, webp (case-insensitive).
"""

import streamlit as st
from pathlib import Path

EXTENSIONS = {".jpg", ".jpeg", ".png", ".gif", ".webp"}


def _collect_images(folder: str) -> list[Path]:
    """Return sorted list of image paths from *folder*."""
    p = Path(folder)
    if not p.exists():
        p.mkdir(parents=True, exist_ok=True)
    images = [f for f in sorted(p.iterdir()) if f.suffix.lower() in EXTENSIONS]
    return images


def render_gallery(folder: str, n_cols: int = 3) -> None:
    images = _collect_images(folder)

    if not images:
        # Show placeholder tiles so the layout is visible before photos are added
        st.markdown("""
        <div style="text-align:center;padding:40px 0;color:#555;
                    font-family:'Helvetica Neue',sans-serif;font-size:0.85rem;
                    letter-spacing:0.15em;">
            Add your photos to <code style="color:#888;">images/gallery/</code>
            and they will appear here automatically.
        </div>
        """, unsafe_allow_html=True)

        # Draw placeholder grid
        cols = st.columns(n_cols)
        for i in range(n_cols * 2):
            with cols[i % n_cols]:
                st.markdown(
                    f'<div class="photo-placeholder" style="margin-bottom:12px;">'
                    f'Photo {i + 1}</div>',
                    unsafe_allow_html=True,
                )
        return

    # Render actual images in a grid
    cols = st.columns(n_cols)
    for idx, img_path in enumerate(images):
        with cols[idx % n_cols]:
            st.image(str(img_path), use_container_width=True)
            # Optional: show filename as caption (remove the # to enable)
            # st.caption(img_path.stem.replace("-", " ").replace("_", " ").title())
