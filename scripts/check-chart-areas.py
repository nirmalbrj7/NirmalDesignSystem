"""Optional real-browser regression for missing line-chart data.
Run npm run build, then python scripts/check-chart-areas.py with Playwright
and Chromium installed. CHROMIUM_EXECUTABLE and NDS_TEST_THEME are optional.
"""
import itertools
import json
import os
import runpy
from pathlib import Path

helper = runpy.run_path(str(Path(__file__).with_name("check-chart-tooltips.py")))
BASE, themes, modes = (helper[k] for k in ("BASE", "themes", "modes"))
cases = {
    "interior": [[4, 4, None, 4, 4]],
    "leading": [[None, None, 4, 4, 4]],
    "trailing": [[4, 4, 4, None, None]],
    "all-missing": [[None] * 5],
    "isolated": [[None, 4, None, 4, None]],
    "zero": [[4, None, 0, 4, 4]],
    "contiguous": [[4, 4, 4, 4, 4]],
    "all-zero": [[0] * 5],
    "multiple": [[4, 4, None, 4, 4], [None, 3, 3, None, None], [None] * 5],
}
labels = ["Jan", "Feb", "Mar", "Apr", "May"]


def fixture(theme, mode, width, chartonly=False):
    figures = []
    for name, values in cases.items():
        series = [dict(name=f"Series {i+1}", values=v) for i, v in enumerate(values)]
        figures.append(
            f"""<figure id="{name}" class="nds-chart" data-nds-chart="line" data-empty="Withheld" data-labels='{json.dumps(labels)}' data-series='{json.dumps(series)}'><figcaption>{name}</figcaption></figure>"""
        )
    if chartonly:
        style = json.loads(Path(f"src/themes/{theme}.json").read_text())["chart"]
        css = f'<link rel="stylesheet" href="/dist/{theme}/tokens.css"><link rel="stylesheet" href="/dist/charts.css">'
        script = f'<script type="module">import {{drawChart,setChartStyle}} from "/dist/charts.js";setChartStyle({json.dumps(style)});document.querySelectorAll(".nds-chart").forEach(el=>drawChart(el));</script>'
    else:
        css = f'<link rel="stylesheet" href="/dist/{theme}/{theme}.css">'
        script = f'<script src="/dist/{theme}/{theme}.js"></script>'
    return f'<!doctype html><html data-theme="{mode}"><head><meta charset="utf-8">{css}<style>body{{margin:0}}main{{width:{width}px;margin:8px auto}}</style></head><body><main>{"".join(figures)}</main>{script}</body></html>'


# Independent oracle: paths must contain exactly the finite contiguous runs;
# polygons must close vertically at each run endpoint, never cross a null.
# The actual browser's isPointInFill also checks painted-region geometry.
CHECK = """
({cases, area}) => {
  const report = [];
  for (const [name, series] of Object.entries(cases)) {
    const f = document.getElementById(name), svg = f.querySelector('svg');
    if (!svg) throw Error(name + ': no SVG');
    const x = [...svg.querySelectorAll('.hit')].map(h => +h.getAttribute('x') + +h.getAttribute('width')/2);
    const baseline = +svg.querySelector('.baseline').getAttribute('y1');
    const paths = [...svg.querySelectorAll('.series-area')], lines = [...svg.querySelectorAll('.series-line')];
    const near = (a,b) => Math.abs(a-b) <= .07;
    function require(ok, why) { if (!ok) throw Error(name + ': ' + why); }
    const runs = values => {
      const result = [];
      values.forEach((v,i) => {
        if(v !== null) {
          if(i === 0 || values[i-1] === null) result.push([]);
          result[result.length-1].push(i);
        }
      });
      return result;
    };
    const lineRuns = series.map(runs).filter(r => r.length);
    const areaRuns = series.map(runs).map(r=>r.filter(a=>a.length>1)).filter(r=>r.length);
    require(lines.length === lineRuns.length, 'line count');
    require(paths.length === (area ? areaRuns.length : 0), 'area count');
    require(svg.querySelectorAll('.marker').length === series.flat().filter(v=>v!==null).length, 'marker count');
    function coords(d){ return [...d.matchAll(/([ML])(-?\\d+(?:\\.\\d+)?) (-?\\d+(?:\\.\\d+)?)/g)].map(m=>[m[1],Number(m[2]),Number(m[3])]); }
    lines.forEach((l,i)=>{
      const d=l.getAttribute('d'), cs=coords(d), expected=lineRuns[i].flatMap(run=>run.map((j,k)=>[k?'L':'M',x[j]]));
      require(cs.length===expected.length && cs.every((p,j)=>p[0]===expected[j][0] && near(p[1],expected[j][1]) && Number.isFinite(p[2])), 'line path ' + d);
      require(l.getTotalLength()>=0,'line SVG length');
    });
    paths.forEach((p,i)=>{
      const d=p.getAttribute('d'), segments=d.split('Z').filter(Boolean);
      require(segments.length===areaRuns[i].length && d.endsWith('Z'),'closed runs '+d);
      segments.forEach((seg,j)=>{
        const run=areaRuns[i][j], cs=coords(seg), pts=run.map((n,k)=>[k?'L':'M',x[n]]);
        pts.push(['L',x[run.at(-1)]],['L',x[run[0]]]);
        require(cs.length===pts.length && cs.every((c,k)=>c[0]===pts[k][0] && near(c[1],pts[k][1]) && Number.isFinite(c[2])),'area path '+seg);
        require(near(cs.at(-1)[2],baseline)&&near(cs.at(-2)[2],baseline),'baseline closure');
      });
      require(p.getTotalLength()>=0,'area SVG length');
    });
    if (area && name==='interior') {
      const p=paths[0], sample=(xx)=>p.isPointInFill(new DOMPoint(xx,baseline-30));
      require(sample((x[0]+x[1])/2) && sample((x[3]+x[4])/2), 'known areas unpainted');
      require(!sample(x[2]) && !sample((x[1]+x[2])/2) && !sample((x[2]+x[3])/2), 'withheld interval painted');
    }
    report.push(name);
  }
  return report;
}
"""


def inspect(page, theme):
    assert len(page.evaluate(CHECK, {"cases":cases,"area":theme!="newhope"})) == len(cases)
    f = page.locator("#zero")
    summary=f.locator("summary")
    summary.focus()
    page.keyboard.press("Enter")
    assert f.locator("details").evaluate("e=>e.open")
    rows=f.locator("tbody tr").all_text_contents()
    assert "Withheld" in rows[1] and rows[2].endswith("0"), rows
    page.keyboard.press("Enter")
    for index, expected in [(1,"Withheld"),(2,"Series 1: 0")]:
        hit=f.locator(".hit").nth(index)
        hit.scroll_into_view_if_needed()
        hit.hover()
        tip=f.locator(".nds-chart__tip")
        assert tip.is_visible() and expected in tip.inner_text(), (index,tip.inner_text())
        page.mouse.move(0,0)
        assert not tip.is_visible()


def run():
    with helper["sync_playwright"]() as p:
        b=p.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE"))
        combos=[(t,m,v,False,False) for t,m,v in itertools.product(themes,modes,[320,1280])]
        combos += [(t,m,v,True,True) for t,m,v in itertools.product(themes,modes,[320,1280])]
        for t,m,v,only,forced in combos:
            page=b.new_page(viewport={"width":v,"height":850},forced_colors="active" if forced else "none", reduced_motion="reduce" if forced else "no-preference")
            page.route("https://fonts.googleapis.com/**",lambda r:r.abort())
            page.route("https://fonts.gstatic.com/**",lambda r:r.abort())
            page.route(BASE+"fixture.html",lambda r:r.fulfill(content_type="text/html",body=fixture(t,m,184 if v==320 else 900,only)))
            page.goto(BASE+"fixture.html",wait_until="domcontentloaded")
            page.locator("#interior .hit").first.wait_for()
            inspect(page,t)
            print("PASS",t,m,v,"standalone forced colors" if only else "full",flush=True)
            page.close()
        b.close()
        helper["server"].shutdown()


if __name__=="__main__":
    run()
