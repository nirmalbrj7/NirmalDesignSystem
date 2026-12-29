"""Optional browser regression: npm run build, then install Playwright in a
disposable Python environment (python -m pip install playwright;
python -m playwright install chromium). Run python scripts/check-chart-tooltips.py.
Set CHROMIUM_EXECUTABLE to use an existing Chromium binary.
Set NDS_TEST_THEME to run a single theme for debugging.
No package dependency or browser download is added to the design system.
"""

import json
import itertools
import threading
import http.server
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
server = http.server.ThreadingHTTPServer(
    ("127.0.0.1", 0), http.server.SimpleHTTPRequestHandler
)
threading.Thread(target=server.serve_forever, daemon=True).start()
BASE = f"http://127.0.0.1:{server.server_port}/"
themes = "ichimatsu fuji asanoha homura newhope".split()
if os.environ.get("NDS_TEST_THEME"):
    selected = os.environ["NDS_TEST_THEME"]
    if selected not in themes:
        raise ValueError(f"Unknown theme: {selected}")
    themes = [selected]
modes = "day night evening bright".split()
types = "line bar hbar stack funnel range heatmap".split()
long = "Series" + "LongName" * 10
label = "Label" + "Unbroken" * 9


def fixture(theme, mode, width, chartonly=False):
    data = []
    for t in types:
        s = [
            dict(name=long, values=[0, 4, None]),
            dict(name="Second series " + long, values=[1, 5, 7]),
            dict(name="Third series", values=[2, 6, 8]),
        ]
        if t in ["hbar", "funnel"]:
            s = s[:1]
        data.append(
            f"""<figure class="nds-chart" data-nds-chart="{t}" data-empty="Withheld" data-unit=" units" {'data-percent' if t=='stack' else ''} data-labels='{json.dumps([label,'Second','Third'])}' data-series='{json.dumps(s)}'><figcaption>{t}</figcaption></figure>"""
        )
    css = (
        f'<link rel="stylesheet" href="/dist/{theme}/tokens.css"><link rel="stylesheet" href="/dist/charts.css">'
        if chartonly
        else f'<link rel="stylesheet" href="/dist/{theme}/{theme}.css">'
    )
    scripts = (
        '<script type="module">import {drawChart} from "/dist/charts.js"; document.querySelectorAll(".nds-chart").forEach(el=>drawChart(el));</script>'
        if chartonly
        else f'<script src="/dist/{theme}/{theme}.js"></script>'
    )
    return f'<!doctype html><html data-theme="{mode}"><head><meta charset="utf-8">{css}<style>body{{margin:0;font-family:Arial}}main{{width:{width}px;margin:8px auto}}figure{{margin-bottom:20px}} </style></head><body><main>{"".join(data)}</main>{scripts}</body></html>'


def inspect(page, strict, chartonly=False):
    results = []
    for t in types:
        f = page.locator(f'figure[data-nds-chart="{t}"]')
        h = f.locator(".hit")
        assert h.count(), t
        for n in set([0, h.count() - 1]):
            hit = h.nth(n)
            hit.scroll_into_view_if_needed()
            hit.hover()
            tip = f.locator(".nds-chart__tip")
            assert tip.is_visible(), (t, n, "tip missing")
            info = tip.evaluate(
                """tip=>{const r=tip.getBoundingClientRect(),p=tip.parentElement.getBoundingClientRect();return {x:r.left,y:r.right,p:p.left,q:p.right,w:r.width,c:tip.clientWidth,s:tip.scrollWidth,text:tip.textContent,markers:[...tip.querySelectorAll('i')].map(x=>x.getBoundingClientRect().width),title:tip.querySelector('b').textContent}}"""
            )
            results.append((t, n, info))
            if strict:
                assert info["x"] >= info["p"] - 1 and info["y"] <= info["q"] + 1, (
                    t,
                    n,
                    info,
                )
                assert info["s"] <= info["c"] + 1, (t, n, info)
                assert min(info["markers"]) >= 7.9, (t, n, info)
                assert info["title"] and (
                    long in info["text"] or t == "heatmap" or t == "bar"
                ), (t, n, info)
                if t == "line" and n == 0:
                    assert "0 units" in info["text"] and info["title"] == label
                if t == "line" and n > 0:
                    assert "Withheld" in info["text"]
                if t == "line":
                    assert (
                        f.locator(".crosshair").get_attribute("visibility") == "visible"
                    )
            page.mouse.move(0, 0)
            assert not tip.is_visible(), (t, n, "not hidden")
        if strict:
            summary = f.locator("summary")
            summary.focus()
            page.keyboard.press("Enter")
            assert f.locator("details").get_attribute("open") is not None
            assert (
                "0 units" in f.locator("table").inner_text()
                and "Withheld" in f.locator("table").inner_text()
            )
            page.keyboard.press("Enter")
            assert f.locator("details").get_attribute("open") is None
    return results


def run():
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE"))
        combos = [
            (t, m, v, 184 if v == 320 else 900, False)
            for t, m, v in itertools.product(themes, modes, [320, 1280])
        ] + [
            (t, "day", v, 184 if v == 320 else 900, True)
            for t, v in itertools.product(themes, [320, 1280])
        ]
        for t, m, v, w, only in combos:
            page = b.new_page(
                viewport={"width": v, "height": 850},
                forced_colors="none",
                reduced_motion="reduce" if m == "night" else "no-preference",
            )
            page.route("https://fonts.googleapis.com/**", lambda r: r.abort())
            page.route("https://fonts.gstatic.com/**", lambda r: r.abort())
            page.route(
                BASE + "fixture.html",
                lambda r: r.fulfill(
                    content_type="text/html", body=fixture(t, m, w, only)
                ),
            )
            page.goto(BASE + "fixture.html", wait_until="domcontentloaded")
            page.locator(".hit").first.wait_for()
            rs = inspect(page, True, only)
            print("PASS", t, m, v, "chartonly" if only else "full", flush=True)
            page.close()
        for t, v in itertools.product(themes, [320, 1280]):
            page = b.new_page(
                viewport={"width": v, "height": 850},
                forced_colors="active",
                reduced_motion="reduce",
            )
            page.route("https://fonts.googleapis.com/**", lambda r: r.abort())
            page.route("https://fonts.gstatic.com/**", lambda r: r.abort())
            page.goto(
                BASE + f"site/index.html?theme={t}&mode=day#c-Chart",
                wait_until="domcontentloaded",
            )
            page.locator(f'html[data-pg-theme="{t}"]').wait_for(state="attached")
            section = page.locator("#c-Chart")
            hits = section.locator('figure[data-nds-chart="line"] .hit')
            hits.first.wait_for()
            for hit in [hits.first, hits.last]:
                hit.scroll_into_view_if_needed()
                hit.hover()
                tip = section.locator('figure[data-nds-chart="line"] .nds-chart__tip')
                assert tip.is_visible()
                assert tip.evaluate("el=>getComputedStyle(el).outlineStyle") == "solid"
                assert tip.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
                assert tip.evaluate(
                    "el=>el.getBoundingClientRect().left>=el.parentElement.getBoundingClientRect().left-1 && el.getBoundingClientRect().right<=el.parentElement.getBoundingClientRect().right+1"
                )
                page.mouse.move(0, 0)
                assert not tip.is_visible()
            page.close()
            print("PASS gallery forced colors", t, v, flush=True)
        b.close()
        server.shutdown()


if __name__ == "__main__":
    run()
