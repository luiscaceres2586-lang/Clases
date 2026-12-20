import re
def scan_end(t, i):
    """devuelve índice del fin de la expresión/bloque que empieza en i (JS-aware simple)"""
    depth=0; q=None; n=len(t); j=i
    while j<n:
        c=t[j]
        if q:
            if c=='\\': j+=2; continue
            if q=='`' and c=='$' and t[j+1:j+2]=='{':
                # template expr: skip balanced braces
                d=1; j+=2
                while j<n and d:
                    if t[j]=='{': d+=1
                    elif t[j]=='}': d-=1
                    j+=1
                continue
            if c==q: q=None
        else:
            if c in '\'"`': q=c
            elif c=='/' and t[j+1:j+2]=='/':
                j=t.find('\n',j); continue
            elif c=='/' and t[j+1:j+2]=='*':
                j=t.find('*/',j)+2; continue
            elif c in '([{': depth+=1
            elif c in ')]}':
                depth-=1
                if depth==0 and c=='}' : return j+1
            elif c==';' and depth==0: return j+1
        j+=1
    return -1
def find_const(t,name):
    m=re.search(r'^(const|let|var)\s+'+re.escape(name)+r'\s*=',t,re.M)
    if not m: return None
    e=scan_end(t,m.end())
    # consts terminan en ';' a profundidad 0
    d=0;q=None;j=m.end();n=len(t)
    while j<n:
        c=t[j]
        if q:
            if c=='\\': j+=2; continue
            if q=='`' and c=='$' and t[j+1:j+2]=='{':
                dd=1;j+=2
                while j<n and dd:
                    if t[j]=='{':dd+=1
                    elif t[j]=='}':dd-=1
                    j+=1
                continue
            if c==q:q=None
        else:
            if c in '\'"`':q=c
            elif c=='/' and t[j+1:j+2]=='/': j=t.find('\n',j);continue
            elif c in '([{':d+=1
            elif c in ')]}':d-=1
            elif c==';' and d==0:return m.start(),j+1
        j+=1
    return None
def find_func(t,name):
    m=re.search(r'^(async\s+)?function\s+'+re.escape(name)+r'\s*\(',t,re.M)
    if not m: return None
    k=t.find('{',m.end()); 
    # saltar paréntesis de parámetros
    d=0;j=m.end()-1
    while True:
        if t[j]=='(':d+=1
        elif t[j]==')':
            d-=1
            if d==0:break
        j+=1
    k=t.find('{',j)
    e=scan_end(t,k)
    return m.start(),e
