#!/usr/bin/env python3
"""Convierte clases de formato antiguo (const SL) en contenido JSON y las construye."""
import json,re,subprocess,sys
sys.path.insert(0,'herramientas'); from construir_clase import construir
base=json.load(open('contenido/semana2_mat4_p1.json'))
JS="const o=require('./herramientas/extraer_antigua.js')(process.argv[1]);console.log(JSON.stringify(o))"
def limpio(t): return re.sub(r'\s+([.,;:!?])',r'\1',t).strip()
for w in map(int,sys.argv[1:]):
    ruta=f'periodo-1/aritmetica-4/semana{w}_mat4_p1.html'
    o=json.loads(subprocess.check_output(['node','-e',JS,ruta]))
    SL=o['SL']; titulo=re.sub(r'^.*?—\s*','',SL[0]['title']).strip()
    dba=(o.get('CLASE_META') or {}).get('dba') or base['meta']['dba']
    S=[{'type':'intro','titulo':f'¡Misión: {titulo}!','mision':[f'🎯 Aprenderás: {titulo}.','👆 Harás: unir, arrastrar, completar y jugar.','🏆 Ganarás: 🪙 monedas, cofres y el premio de la clase.']}]
    todos=[s for s in SL if s['type']=='quiz']; quizzes=todos[:-1]
    infos=[]
    for s in SL:
        if s['type']!='info' or re.search('cuaderno|misión|semana|casa',s['title'],re.I): continue
        partes=[limpio(p) for p in s['txt'].split('|')]
        reto=next((i for i,p in enumerate(partes) if 'Mini-reto' in p),len(partes))
        L=[p for p in partes[:reto] if len(p)>25 and not p.startswith('¡')]
        if not L: continue
        ej=next((p for p in L[1:] if re.search(r'\d',p)),'')
        d={'type':'info','titulo':s['title'],'texto':L[0],'ejemplo':ej}
        pasos=[{'t':f'Paso {i+1}','d':p,'ej':''} for i,p in enumerate(L[1:4]) if p!=ej]
        if pasos:d['pasos']=pasos
        infos.append(d)
    def preg(q,i,p):
        return {'id':f'{p}{i+1}','dba':dba,'nivel':'aplicar','enunciado':q.get('pregunta') or q.get('enunciado'),'calc':None,
          'retroalimentacion':q.get('retro') or q.get('retroalimentacion',''),'errorComun':q.get('pistaAyuda') or q.get('errorComun',''),
          'opciones':[{'id':x['id'],'texto':x['texto'],'correcta':bool(x.get('correcta'))} for x in q['opciones']]}
    act=[]
    if o.get('FILL_EJS'): act.append({'type':'fill','titulo':'Completa la cuenta','items':[{'antes':f['antes'],'ans':[f['blank'],f['blank'].replace('.','')],'despues':f.get('despues',''),'porQue':f"La respuesta es {f['blank']}."} for f in o['FILL_EJS']]})
    if o.get('MATCH_PARES'): act.append({'type':'enlazar','titulo':'Une las parejas','intro':'Une cada idea con su pareja.','ejemplo':f"{o['MATCH_PARES'][0]['izq']} → {o['MATCH_PARES'][0]['der']}",'pares':[{**p,'porQue':f"{p['izq']}: {p['der']}."} for p in o['MATCH_PARES']]})
    D=o.get('DRAG_FRACCIONES')
    if D:
        a,b={3:('Suma','Resta'),4:('Conmutativa','Asociativa'),5:('Distributiva con suma','Distributiva con resta'),6:('Por 10','Por 100'),7:('Por las unidades','Por las decenas'),8:('Por las unidades','Por decenas o centenas')}[w]
        nom={'propia':a,'impropia':b}
        tipos=list(dict.fromkeys(x['tipo'] for x in D))
        act.append({'type':'drag','titulo':'Arrastra a su grupo','zonas':[{'id':t,'nombre':nom.get(t,t.replace('_',' ').capitalize())} for t in tipos],'chips':[{'t':x['texto'],'z':x['tipo'],'porQue':f"Va en «{nom.get(x['tipo'],x['tipo'])}»."} for x in D]})
    if o.get('SLOT_PREGUNTAS'):
        act.append({'type':'minijuego','juego':'carrera','titulo':'Carrera de cálculo','rondas':[{'q':q['pregunta'],'ops':[x['t'] for x in q['opciones']][:4],'ok':[x['c'] for x in q['opciones']].index(True),'porQue':'Respuesta correcta: '+next(x['t'] for x in q['opciones'] if x['c'])+'.'} for q in o['SLOT_PREGUNTAS']]})
    if o.get('WS_PALABRAS'):
        g={x['termino'].upper():x['definicion'] for x in o.get('GLOSARIO') or []}
        act.append({'type':'sopa','titulo':'Sopa de palabras','intro':'Lee la pista y encuentra la palabra.','tam':10,'palabras':[{'palabra':p,'pista':g.get(p,f'Palabra de la clase con {len(p)} letras')[:90]} for p in o['WS_PALABRAS']]})
    n=max(len(quizzes),1)
    for i,qz in enumerate(quizzes):
        S+=infos[i*len(infos)//n:(i+1)*len(infos)//n]
        S+=act[i*len(act)//n:(i+1)*len(act)//n]
        S.append({'type':'quiz','titulo':f'Quiz {i+1}','preguntas':[preg(q,j,'q') for j,q in enumerate(qz['preguntas'])]})
    pq=todos[-1]['preguntas']
    S.append({'type':'evalFinal','titulo':'Reto final','preguntas':[preg(q,j,'e') for j,q in enumerate(pq)]})
    S.append({'type':'final','titulo':'¡Misión cumplida!','aprendiste':[d['titulo'] for d in infos][:3],'siguiente':'Sigue practicando en tu cuaderno.'})
    for i,s in enumerate(S): s['id']=f't{i+1:02d}'
    c={'ruta':ruta,'tituloPagina':f'Semana {w} · {titulo} · Aritmética 4° · Período 1','h1':titulo,'sub':f'Aritmética 4° · Semana {w}',
       'meta':{**base['meta'],'claseId':f'semana{w}_mat4_p1','semana':w,'titulo':titulo,'dba':dba},'slides':S}
    j=f'contenido/semana{w}_mat4_p1.json'; json.dump(c,open(j,'w'),ensure_ascii=False,indent=1); construir(j)
    print({k:sum(x['type']==k for x in S) for k in ['info','quiz']},[len(x['preguntas']) for x in S if 'preguntas' in x],[x['type'] for x in act])
