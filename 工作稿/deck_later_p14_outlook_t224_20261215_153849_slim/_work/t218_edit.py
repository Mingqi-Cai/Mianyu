p='index.html'
L=open(p,encoding='utf-8').read().split('\n')
SKY='#87CEEB'; HAZE='#9FB9CC'
def rep(n, old, new, must):
    i=n-1
    assert must in L[i], (n, L[i])
    assert old in L[i], (n, L[i])
    L[i]=L[i].replace(old,new)
rep(1029,'fill="#C2D3E0"','fill="%s"'%SKY,'x="168" y="28"')
rep(1030,'fill="#C2D3E0"','fill="%s"'%SKY,'x="180" y="46"')
rep(1031,'fill="#C2D3E0"','fill="%s"'%SKY,'x="214" y="36"')
for n,x in ((1048,'cx="28"'),(1049,'cx="84"')):
    rep(n,'fill="#C2D3E0" fill-opacity=".85"','fill="#FFFFFF"','<ellipse '+x)
rep(1074,'fill="#C2D3E0"','fill="%s"'%HAZE,'x="36" y="118"')
rep(1077,'fill="#C2D3E0"','fill="%s"'%HAZE,'x="36" y="196"')
rep(1078,'fill="#C2D3E0"','fill="%s"'%HAZE,'x="192" y="196"')
rep(1079,'fill="#C2D3E0"','fill="%s"'%HAZE,'x="28" y="86"')
rep(1082,'fill="#C2D3E0"','fill="%s"'%SKY,'x="248" y="86"')
open(p,'w',encoding='utf-8').write('\n'.join(L))
c='assets/css/p14.css'
s=open(c,encoding='utf-8').read()
old='.slide-outlook14 .p14-close { font-size: 32px; }'
assert s.count(old)==1
s=s.replace(old,'/* t218u：箭头下方收束语 32px → 35px */\n.slide-outlook14 .p14-close { font-size: 35px; }')
open(c,'w',encoding='utf-8').write(s)
print('ok')
