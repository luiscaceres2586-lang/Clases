#!/usr/bin/env python3
"""Recorre las diapositivas de una clase (motor nuevo) y avisa de errores o textos rotos."""
import sys,os,pathlib
from playwright.sync_api import sync_playwright
f=pathlib.Path(sys.argv[1]).resolve();t=f.with_name('_prueba.html');s=f.read_text(encoding='utf-8')
t.write_text(s.replace('function render(entrando) {','window.__ir=irA;\nfunction render(entrando) {',1),encoding='utf-8')
try:
    with sync_playwright() as p:
        b=p.chromium.launch();g=b.new_page(viewport={'width':390,'height':780});e=[];g.on('pageerror',lambda x:e.append(str(x)[:200]))
        g.goto(t.as_uri()+'?est=ana');g.wait_for_timeout(2500);mal=[];n=0
        for i in range(60):
            n_real=g.evaluate(f"(__ir({i}),0)");g.wait_for_timeout(200);x=g.inner_text('#stage')
            if x==locals().get('ant'):break
            ant=x;n+=1
            if len(x)<20 or '{yo}' in x or 'undefined' in x:mal.append(i+1)
        print(f.name,'diapositivas:',n,'problemas:',mal,'errores:',e[:3]);b.close()
finally:os.remove(t)
