import sys,re
t=open(sys.argv[1],encoding='utf-8').read()
L=t.split('\n')
print(len(L), len(t), sum(1 for l in L if not l.strip()))
print('speaker lines', sum(1 for l in L if re.match(r'^.+\(\d\d:\d\d:\d\d\):\s*$', l)))
print(max(len(l) for l in L))
print(repr(L[-3:]))
print('crlf', '\r' in t)
