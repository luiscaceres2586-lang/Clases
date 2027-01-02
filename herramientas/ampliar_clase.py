#!/usr/bin/env python3
"""Añade diapositivas a una clase desde un JSON {teoria:[],lectura:[]} y la reconstruye sin bajar versiones de scripts."""
import json,re,sys,pathlib
sys.path.insert(0,'herramientas');from construir_clase import construir
j,extra=sys.argv[1],json.load(open(sys.argv[2]));c=json.load(open(j));S=c['slides'];h=pathlib.Path(c['ruta'])
viejo=re.findall(r'<script src="([^"?]+)\?v=([^"]+)"',h.read_text(encoding='utf-8'))
i=next(k for k,s in enumerate(S) if s['type']=='drag');S[i:i]=extra['teoria']
i=next(k for k,s in enumerate(S) if s.get('titulo')=='Quiz 2');S[i:i]=extra['lectura']
for n,s in enumerate(S):s['id']=f't{n+1:02d}'
json.dump(c,open(j,'w'),ensure_ascii=False,indent=1);construir(j)
s=h.read_text(encoding='utf-8')
for src,v in viejo:
    if src in s:s=re.sub(re.escape(src)+r'\?v=[^"]+',src+'?v='+v,s)
    elif 'aula-cine' in src:k=s.rfind('</body>');s=s[:k]+f'<script src="{src}?v={v}"></script>\n'+s[k:]
if 'aula-cine.js' not in s:k=s.rfind('</body>');s=s[:k]+'<script src="../../recursos/js/aula-cine.js?v=8"></script>\n'+s[k:]
h.write_text(s,encoding='utf-8');print(len(S),'diapositivas')
