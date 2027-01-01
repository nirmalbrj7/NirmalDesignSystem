"""Optional browser regression for long line-series end names.
Run npm run build and install Playwright + Chromium in a disposable environment.
CHROMIUM_EXECUTABLE and NDS_TEST_THEME are optional.
"""
import itertools
import json
import os
import runpy
from pathlib import Path

helper = runpy.run_path(str(Path(__file__).with_name("check-chart-tooltips.py")))
BASE, themes, modes = (helper[k] for k in ("BASE", "themes", "modes"))
names = ["Wide W" + "W" * 90, "Project " + "M" * 90, "Short", "研究🚀" * 35]
series = [dict(name=name, values=[2+i, None if i==0 else 2, 6+i/4]) for i,name in enumerate(names)]


def fixture(theme, mode, width, only):
    return helper["fixture"](theme, mode, width, only).replace(
        "</main>", f"""
        <figure id="endpoint" class="nds-chart" data-nds-chart="line" data-empty="Withheld"
        data-labels='["Jan","Feb","Mar"]' data-series='{json.dumps(series, ensure_ascii=False)}'>
        <figcaption>Endpoint names</figcaption></figure>
        </main>""")


def inspect(page, wide):
    f = page.locator("#endpoint")
    labels = f.locator(".line-end-name")
    assert labels.count() == (len(names) if wide else 0)
    if wide:
        result = labels.evaluate_all("""ns=>ns.map(n=>{
            const b=n.getBBox(), w=n.ownerSVGElement.viewBox.baseVal.width;
            return {text:n.textContent, x:b.x, end:b.x+b.width,w}
        })""")
        assert all(r["text"] and r["end"] <= r["w"]-3.9 and r["x"]>=0 for r in result), result
        assert any(r["text"]=="Short" for r in result), result
        assert sum(r["text"].endswith("…") for r in result)==3,result
    assert f.locator(".marker").count()==11
    assert f.locator(".series-line").count()==4
    assert all(name in f.locator(".nds-chart__legend").inner_text() for name in names)
    summary = f.locator("summary")
    summary.focus()
    page.keyboard.press("Enter")
    assert f.locator("details").evaluate("d=>d.open")
    for name in names:
        assert name in f.locator("thead").inner_text()
    assert "Withheld" in f.locator("tbody tr").nth(1).inner_text()
    page.keyboard.press("Enter")
    hit = f.locator(".hit").last
    hit.scroll_into_view_if_needed()
    hit.hover()
    tip=f.locator(".nds-chart__tip")
    assert tip.is_visible() and all(name in tip.inner_text() for name in names)
    page.mouse.move(0,0)


def run():
    with helper["sync_playwright"]() as p:
        b=p.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE"))
        for t,m,w,only in itertools.product(themes,modes,[320,1280],[False,True]):
            page=b.new_page(viewport={"width":w,"height":900},forced_colors="active" if only else "none",reduced_motion="reduce" if only else "no-preference")
            page.route("https://fonts.googleapis.com/**",lambda r:r.abort())
            page.route("https://fonts.gstatic.com/**",lambda r:r.abort())
            page.route(BASE+"fixture.html",lambda r:r.fulfill(content_type="text/html",body=fixture(t,m,184 if w==320 else 900,only)))
            page.goto(BASE+"fixture.html",wait_until="domcontentloaded")
            page.locator("#endpoint .hit").first.wait_for()
            inspect(page,w==1280)
            # The same chart crossing the name-display breakpoint redraws and refits.
            if w==1280:
                page.locator("main").evaluate("e=>e.style.width='320px'")
                page.wait_for_function("!document.querySelector('#endpoint .line-end-name')")
                page.locator("main").evaluate("e=>e.style.width='900px'")
                page.wait_for_function("document.querySelectorAll('#endpoint .line-end-name').length===4")
                inspect(page,True)
            print("PASS",t,m,w,"standalone forced colors" if only else "full",flush=True)
            page.close()
        b.close()
        helper["server"].shutdown()


if __name__=="__main__":
    run()
