"""Optional real-browser regression for chart tables.
Run npm run build, then python scripts/check-chart-tables.py with Playwright
and Chromium installed. CHROMIUM_EXECUTABLE and NDS_TEST_THEME are optional.
"""
import itertools
import os
import runpy
from pathlib import Path

helper = runpy.run_path(str(Path(__file__).with_name("check-chart-tooltips.py")))
BASE, fixture = helper["BASE"], helper["fixture"]
themes, modes, types = (helper[k] for k in ("themes", "modes", "types"))


def inspect(page, width):
    for kind in types:
        figure = page.locator(f'figure[data-nds-chart="{kind}"]')
        summary, scroll = figure.locator("summary"), figure.locator(".nds-chart__scroll")
        hint = figure.locator(".nds-chart__scroll-hint")
        summary.focus()
        page.keyboard.press("Enter")
        page.wait_for_function(
            """kind=>{const d=document.querySelector('figure[data-nds-chart="'+kind+'"] details');
            const s=d.querySelector('.nds-chart__scroll'),h=d.querySelector('p');
            return d.open && h.hidden === (s.scrollWidth <= s.clientWidth + 1) &&
            s.tabIndex === (h.hidden ? -1 : 0)}""", arg=kind)
        table = scroll.locator("table")
        assert "0 units" in table.inner_text() and "Withheld" in table.inner_text(), kind
        assert table.locator("th[scope=row]").count() and table.locator("th[scope=col]").count()
        assert scroll.get_attribute("aria-label") == f"{kind}: data table"
        metrics = scroll.evaluate("""e=>({w:e.clientWidth,s:e.scrollWidth,x:e.getBoundingClientRect().left,r:e.getBoundingClientRect().right,fig:e.closest('figure').getBoundingClientRect().right})""")
        assert metrics["r"] <= metrics["fig"] + 1, (kind, metrics)
        overflow = metrics["s"] > metrics["w"] + 1
        assert overflow == hint.is_visible(), (kind, metrics)
        assert scroll.get_attribute("tabindex") == ("0" if overflow else "-1")
        if width == 184:
            assert overflow, (kind, metrics)
            assert metrics["s"] < 900, (kind, metrics)
        page.keyboard.press("Tab")
        if overflow:
            assert scroll.evaluate("e=>e===document.activeElement")
            assert scroll.evaluate("e=>getComputedStyle(e).outlineStyle") == "solid"
            page.keyboard.press("ArrowRight")
            page.wait_for_function("""kind=>document.querySelector('figure[data-nds-chart="'+kind+'"] .nds-chart__scroll').scrollLeft > 0""",arg=kind)
            page.wait_for_timeout(300)  # Allow native smooth key scrolling to settle.
            old = scroll.evaluate("e=>e.scrollLeft")
            old_node = scroll.element_handle()
            # Resize enough to redraw SVG with the scroll region focused.
            page.locator("main").evaluate("(e,w)=>e.style.width=w+'px'",width+40)
            page.wait_for_function("e=>!e.isConnected",arg=old_node)
            page.wait_for_function("""kind=>{const s=document.querySelector('figure[data-nds-chart="'+kind+'"] .nds-chart__scroll');return s===document.activeElement && s.parentElement.open && s.scrollLeft>0}""",arg=kind)
            assert abs(scroll.evaluate("e=>e.scrollLeft") - min(old,scroll.evaluate("e=>e.scrollWidth-e.clientWidth"))) <= 1, (kind,old,scroll.evaluate("e=>e.scrollLeft"))
            old_node = scroll.element_handle()
            page.locator("main").evaluate("(e,w)=>e.style.width=w+'px'",width)
            page.wait_for_function("e=>!e.isConnected",arg=old_node)
            page.wait_for_function("""kind=>document.querySelector('figure[data-nds-chart="'+kind+'"] .nds-chart__scroll')===document.activeElement""",arg=kind)
            page.keyboard.press("Shift+Tab")
            assert summary.evaluate("e=>e===document.activeElement")
        else:
            assert not scroll.evaluate("e=>e===document.activeElement")
            summary.focus()
        page.keyboard.press("Enter")
        assert not figure.locator("details").evaluate("e=>e.open")


def run():
    with helper["sync_playwright"]() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE"))
        combos = [(t,m,v,False,False) for t,m,v in itertools.product(themes,modes,[320,1280])]
        combos += [(t,"day",v,True,True) for t,v in itertools.product(themes,[320,1280])]
        for t,m,v,only,forced in combos:
            page=b.new_page(viewport={"width":v,"height":850},forced_colors="active" if forced else "none",reduced_motion="reduce" if forced else "no-preference")
            page.route("https://fonts.googleapis.com/**", lambda r:r.abort())
            page.route("https://fonts.gstatic.com/**", lambda r:r.abort())
            w=184 if v==320 else 900
            page.route(BASE+"fixture.html",lambda r:r.fulfill(content_type="text/html",body=fixture(t,m,w,only)))
            page.goto(BASE+"fixture.html",wait_until="domcontentloaded")
            page.locator("summary").first.wait_for()
            inspect(page,w)
            print("PASS",t,m,v,"chart-only forced colors" if only else "full",flush=True)
            page.close()
        for t,v in itertools.product(themes,[320,1280]):
            page=b.new_page(viewport={"width":v,"height":850},forced_colors="active",reduced_motion="reduce")
            page.route("https://fonts.googleapis.com/**", lambda r:r.abort())
            page.route("https://fonts.gstatic.com/**", lambda r:r.abort())
            page.goto(BASE+f"site/index.html?theme={t}&mode=day#c-Chart",wait_until="domcontentloaded")
            page.locator(f'html[data-pg-theme="{t}"]').wait_for(state="attached")
            section=page.locator("#c-Chart")
            for kind in types:
                figure=section.locator(f'figure[data-nds-chart="{kind}"]')
                summary=figure.locator("summary")
                summary.focus()
                page.keyboard.press("Enter")
                scroll=figure.locator(".nds-chart__scroll")
                hint=figure.locator(".nds-chart__scroll-hint")
                scroll.wait_for(state="visible")
                page.wait_for_function("""kind=>{const s=document.querySelector('#c-Chart figure[data-nds-chart="'+kind+'"] .nds-chart__scroll');return s.tabIndex===(s.scrollWidth>s.clientWidth+1?0:-1) && s.previousElementSibling.hidden===(s.scrollWidth<=s.clientWidth+1)}""",arg=kind)
                assert scroll.locator("th[scope=row]").count()
                if scroll.get_attribute("tabindex")=="0":
                    assert hint.is_visible()
                    page.keyboard.press("Tab")
                    assert scroll.evaluate("e=>e===document.activeElement")
                    page.keyboard.press("Shift+Tab")
                assert summary.evaluate("e=>e===document.activeElement")
                page.keyboard.press("Enter")
                assert not figure.locator("details").evaluate("e=>e.open")
            print("PASS gallery forced colors",t,v,flush=True)
            page.close()
        b.close()
        helper["server"].shutdown()


if __name__=="__main__":
    run()
