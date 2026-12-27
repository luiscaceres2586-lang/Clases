import sys
from playwright.sync_api import sync_playwright
N=int(sys.argv[1]); errs=[]
url='http://localhost:8765/periodo-1/aritmetica-5/semana%d_mat5_p1.html?est=Estudiante%%20Prueba&grupo=501'%N
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1100,'height':860})
    pg.on('pageerror',lambda e: errs.append(str(e)[:250]))
    pg.on('console',lambda m: errs.append(m.text[:200]) if m.type=='error' and 'favicon' not in m.text else None)
    pg.goto(url); pg.wait_for_timeout(1500)
    try: pg.get_by_text('Entrar sin nota').click(timeout=3000)
    except Exception: pass
    pg.wait_for_timeout(400)
    n=pg.evaluate('TOT'); print('TOT',n,'|',pg.evaluate('document.querySelector(".hud-title").textContent'),'|',pg.evaluate('document.querySelector(".hud-sub").textContent'))
    print(pg.evaluate('PREFIX()'), pg.evaluate('JSON.stringify(AULA_RESUMEN())')[:130], pg.evaluate('SL.filter(s=>s.type==="quiz").map(s=>s.preguntas.length)'))
    for i in range(n):
        pg.evaluate('(i)=>{st.slide=i;render();}',i); pg.wait_for_timeout(150)
    b.close()
print('ERRORES:',errs[:6])
