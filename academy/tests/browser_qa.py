"""Run: python academy/tests/browser_qa.py (requires playwright and Chromium)."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[2]
server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
Thread(target=server.serve_forever,daemon=True).start()
BASE=f"http://127.0.0.1:{server.server_port}/academy/"
PAGES={"index.html":18,"web-lab.html":4,"engine-lab.html":6,"balance-lab.html":6,"git-lab.html":6,"architecture-lab.html":6,"qa-lab.html":6,"collab-lab.html":6,"design-lab.html":6,"capstone-lab.html":6}
WIDTHS=[320,360,412,700,800,960]
errors=[]
def check(condition,label):
    if not condition: errors.append(label)
def layout(page,label):
    page.wait_for_timeout(70)
    widths=page.evaluate("({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth})")
    if widths["scroll"]>widths["width"]+2:
        offenders=page.evaluate("""()=>[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+2}).slice(0,8).map(e=>[e.tagName,e.id,String(e.className)])""")
        errors.append(f"{label}: overflow {widths}, {offenders}")
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True)
        context=browser.new_context(viewport={"width":360,"height":800},has_touch=True,accept_downloads=True)
        page=context.new_page()
        page.set_default_timeout(8000)
        page.on("pageerror",lambda e: errors.append("JS error: "+str(e)))
        page.goto(BASE+"index.html?home=1")
        check(page.locator(".academy-course").count()==10,"dashboard course count")
        page.locator("#academy-search").fill("게임")
        check(0<page.locator(".academy-course:visible").count()<10,"course search")
        page.locator("#academy-search").fill("")
        for name,n in PAGES.items():
            page.goto(BASE+name+("?home=1" if name=="index.html" else "?lesson=1"))
            page.wait_for_function("typeof AcademyTouch !== 'undefined' && typeof AcademyUI !== 'undefined'")
            for w in WIDTHS:
                page.set_viewport_size({"width":w,"height":800})
                layout(page,f"{name} @ {w}")
            page.set_viewport_size({"width":360,"height":800})
            for i in range(n):
                if name=="index.html":
                    page.locator("#mobileNav").select_option(str(i))
                    check(page.locator("#editor").count()==1,f"foundation chapter {i+1}")
                else:
                    page.locator("#lesson").select_option(str(i))
                    check(page.locator("#lesson").input_value()==str(i),f"{name} lesson {i+1}")
                layout(page,f"{name} lesson {i+1} @360")
            print("checked",name,n,flush=True)
        page.goto(BASE+"index.html?chapter=1")
        page.locator("#mobileNav").select_option("2")
        check("chapter=3" in page.url,"foundation URL update")
        page.reload()
        check(page.locator("#mobileNav").input_value()=="2","foundation reload lesson")
        page.locator("#editor").fill("console.log(42);")
        page.locator("#run").click()
        page.wait_for_function("document.querySelector('#output').textContent.includes('42')")
        page.reload()
        check(page.locator("#editor").input_value()=="console.log(42);","foundation saved code")
        page.goto(BASE+"web-lab.html?lesson=1")
        page.locator(".academy-web-tabs button").nth(2).click()
        check(page.locator("#js").is_visible() and not page.locator("#html").is_visible(),"web tab")
        ed=page.locator("#js")
        ed.fill("let n=1;")
        ed.evaluate("(e)=>e.setSelectionRange(e.value.length,e.value.length)")
        page.locator(".academy-editor-tools:visible").get_by_role("button",name="중괄호 삽입").click()
        check(ed.input_value()=="let n=1;{}","touch insertion")
        page.locator(".academy-web-tabs button").nth(0).click()
        page.locator(".academy-web-tabs button").nth(2).click()
        check(ed.input_value()=="let n=1;{}","web tab preserves edits")
        page.locator(".academy-lesson-stepper button").last.click()
        check(page.locator("#lesson").input_value()=="1" and "lesson=2" in page.url,"lab next + URL")
        page.reload()
        check(page.locator("#lesson").input_value()=="1","lab reload")
        page.locator(".academy-lesson-stepper button").first.click()
        page.locator(".academy-web-tabs button").nth(2).click()
        check(page.locator("#js").input_value()=="let n=1;{}","web saved code")
        page.goto(BASE+"capstone-lab.html?lesson=1")
        for i in range(5):
            page.locator("#lesson").select_option(str(i))
            answer=page.evaluate("(i)=>AcademyCapstone.specs[i].answer",i)
            page.locator("#editor").fill(answer)
        page.locator("#all").click()
        page.wait_for_function("document.querySelector('#allResult').textContent.includes('21/21')")
        check(page.locator("#preview").is_enabled(),"capstone test gate")
        page.locator("#preview").click()
        frame=page.frame_locator("#game")
        frame.locator("#hud").wait_for()
        frame.locator("#restart").click()
        check(frame.locator("#arena").is_visible(),"game preview")
        with page.expect_download() as d: page.locator("#export").click()
        check(d.value.suggested_filename.endswith(".html"),"game HTML download")
        page.set_viewport_size({"width":800,"height":800})
        layout(page,"capstone resize unfolded")
        page.set_viewport_size({"width":320,"height":800})
        layout(page,"capstone resize folded")
        # EDU026: exercise the advanced reader and merged glossary in a real browser.
        page.goto(BASE+"encyclopedia.html?chapter=210")
        page.wait_for_selector("#bookBody .book-title")
        check(page.locator("#chapter option").count()==150,"advanced reader chapter count")
        check("대비율 21.00:1" in page.locator("#experiment .exp-result").inner_text(),"contrast default")
        page.locator("#experiment input[type=range]").first.fill("18")
        check("대비율 4.60:1" in page.locator("#experiment .exp-result").inner_text(),"contrast range input")
        page.locator("#markRead").click()
        page.locator("#bookmark").click()
        page.reload()
        check(page.locator("#markRead").get_attribute("aria-pressed")=="true","advanced reading persistence")
        check(page.locator("#bookmark").get_attribute("aria-pressed")=="true","advanced bookmark persistence")
        for width in WIDTHS:
            page.set_viewport_size({"width":width,"height":800})
            for n in [71,127,171,186,208,212,220]:
                page.locator("#chapter").select_option(str(n))
                check(page.locator("#position").inner_text().startswith(str(n)+" /"),"advanced route "+str(n))
                layout(page,f"advanced {n} width {width}")
        check(page.locator("#next").is_disabled(),"advanced last chapter boundary")
        page.locator("#chapter").select_option("212")
        check("입력 (0.60, 0.80)" in page.locator("#experiment .exp-result").inner_text(),"joystick default")
        page.goto(BASE+"glossary.html")
        check(page.locator(".glossary-entry").count()==880,"unified glossary count")
        page.locator("#category").select_option("pwa")
        page.locator("#termSearch").fill("IndexedDB")
        check(page.locator(".glossary-entry").count()>0,"glossary filtered search")
        check(page.locator(".glossary-entry a[href='./encyclopedia.html?chapter=215']").count()>0,"glossary chapter link")
        page.locator(".glossary-entry a[href='./encyclopedia.html?chapter=215']").first.click()
        check(page.locator("#chapter").input_value()=="215","glossary navigation")
        context.close()
        browser.close()
finally:
    server.shutdown()
if errors:
    raise AssertionError("\n".join(errors))
print("PASS: 70 practical lessons, advanced reader samples, glossary and selected browser flows")
