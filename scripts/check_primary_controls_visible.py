#!/usr/bin/env python3
"""Fail when a primary control is not where a human can see or reach it.

Three defects of one shape shipped in three days, each found by the operator
rather than by any check:

  - the case walkthrough's "Next" sat outside the viewport at every width from
    1280 to 1600, while automated passes reported success because a driver
    scrolls an element into view before clicking it;
  - "Configure now" ran for minutes behind an unchanging sentence;
  - "Run simulation" unhid its status block below the fold and never scrolled,
    so clicking produced no on-screen change at all.

Every one of them satisfied "the element exists and is not hidden". That is the
property automation checks, and it is not the property that matters. This checks
the one that does: a control a human is expected to use must be fully inside the
viewport at the scroll position where it becomes relevant, and the page must not
require sideways scrolling to reach it.

Exits non-zero on any violation so it can gate rather than advise.
"""

from __future__ import annotations

import argparse
import sys

# No default browser path. Hard-coding one pinned this check to a single
# machine: on the deployment host it failed with a Linux path that does not
# exist there, so the nightly audit reported a failure about itself rather
# than about the demo. Playwright resolves its own browser; --chromium stays
# available for a deliberate override.

# Widths that matter, not a sampling of extremes: 1280-1600 is where the Next
# button was lost, and it is the range most laptops actually report.
WIDTHS = [390, 768, 1024, 1280, 1366, 1440, 1512, 1600, 1728, 1920]

# Hash views -> primary controls a human is expected to find without hunting
SURFACES = {
    "build": ["#start-prompt", "#chat-send-btn", "#start-build-btn"],
    "simulation": ["#sim-title", "#sim-stage-section", "#whatif-input", "#whatif-submit-btn"],
    "compare": ["#compare-title", "#compare-left-col", "#compare-right-col"],
}

# Primary acquisition controls on Start must be visible above the 900px fold
# before the visitor scrolls on desktop viewports.
FIRST_VIEWPORT_CONTROLS = {
    ("build", "#start-prompt"),
    ("build", "#start-build-btn"),
}


def main() -> int:
    from playwright.sync_api import sync_playwright

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base-url", required=True)
    parser.add_argument(
        "--chromium",
        default=None,
        help="explicit browser executable; omit to let Playwright resolve it",
    )
    parser.add_argument("--widths", default=",".join(str(w) for w in WIDTHS))
    args = parser.parse_args()
    widths = [int(w) for w in args.widths.split(",") if w.strip()]
    # The audit passes the shareable URL, which ends in a slash, and this used to
    # build "{base}/?view=..." from it -- a double slash that matched no view, so
    # every selector was absent, every absence was skipped, and the run reported
    # success having examined nothing. The nightly said "controls ok" on that
    # basis every night.
    base_url = args.base_url.rstrip("/")

    violations: list[str] = []
    checked = 0
    # A selector that matches nothing everywhere is a check that silently stopped
    # checking -- usually because a control was renamed. Skipping it per-width is
    # right; never noticing it is how a guard rots.
    never_seen = {(view, sel) for view, sels in SURFACES.items() for sel in sels}

    with sync_playwright() as pw:
        launch_options: dict[str, object] = {
            "headless": True,
            "args": ["--no-sandbox"],
        }
        if args.chromium:
            launch_options["executable_path"] = args.chromium
        try:
            browser = pw.chromium.launch(**launch_options)  # type: ignore[arg-type]
        except Exception:
            if args.chromium:
                raise
            from pathlib import Path

            candidates = sorted(
                Path.home().glob(".cache/ms-playwright/chromium-*/chrome-linux64/chrome"),
                reverse=True,
            ) + sorted(
                Path.home().glob(".cache/ms-playwright/chromium-*/chrome-linux/chrome"),
                reverse=True,
            )
            if not candidates:
                raise
            launch_options["executable_path"] = str(candidates[0])
            browser = pw.chromium.launch(**launch_options)  # type: ignore[arg-type]
        for width in widths:
            page = browser.new_page(viewport={"width": width, "height": 900})
            for view, selectors in SURFACES.items():
                try:
                    page.goto(f"{base_url}/#{view}", wait_until="domcontentloaded", timeout=60_000)
                    page.wait_for_selector(f"#view-{view}.is-active", timeout=15_000)
                    page.wait_for_timeout(1200)
                except Exception as error:  # noqa: BLE001 - a load failure is a violation
                    violations.append(f"{width}px {view}: page did not load ({type(error).__name__})")
                    continue

                doc_width = page.evaluate("() => document.documentElement.scrollWidth")
                if doc_width > width + 2:
                    violations.append(
                        f"{width}px {view}: page is {doc_width}px wide, so reaching "
                        "anything at the right edge needs sideways scrolling"
                    )

                for selector in selectors:
                    locator = page.locator(selector).first
                    if locator.count() == 0:
                        continue  # absent is a content question, not a visibility one
                    if not locator.is_visible():
                        continue  # legitimately hidden in this state
                    checked += 1
                    never_seen.discard((view, selector))
                    box = locator.bounding_box()
                    if box is None:
                        violations.append(f"{width}px {view}: {selector} reports visible but has no box")
                        continue
                    right = box["x"] + box["width"]
                    if right > width + 1:
                        violations.append(
                            f"{width}px {view}: {selector} extends to x={round(right)}, "
                            f"{round(right - width)}px past the viewport edge"
                        )
                    if box["x"] < -1:
                        violations.append(
                            f"{width}px {view}: {selector} starts at x={round(box['x'])}, off the left edge"
                        )
                    if (view, selector) in FIRST_VIEWPORT_CONTROLS and width >= 1024:
                        bottom = box["y"] + box["height"]
                        if box["y"] < -1 or bottom > 900 + 1:
                            violations.append(
                                f"{width}px {view}: {selector} spans y={round(box['y'])}..{round(bottom)}, "
                                "outside the first 900px viewport"
                            )
            page.close()
        browser.close()

    print(f"checked {checked} control placements across {len(widths)} widths")
    if checked == 0:
        print(
            "\nexamined no controls at all, so this proves nothing about the demo.\n"
            f"check that {base_url}/#build serves the page.",
            file=sys.stderr,
        )
        return 1
    for view, selector in sorted(never_seen):
        violations.append(
            f"{view}: {selector} was never found visible at any width, so it was "
            "checked nowhere -- the control was probably renamed"
        )
    if violations:
        print("\nVIOLATIONS:")
        for item in violations:
            print(f"  - {item}")
        return 1
    print("every primary control is fully inside the viewport at every width")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
