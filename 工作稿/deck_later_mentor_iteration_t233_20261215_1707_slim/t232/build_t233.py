
import html, re, shutil, os
src = '/home/box/agent-data/agents/0bdd76e6-d8d1-4ec6-8df1-70cbec158982/attachments/e791c1eb1843e461ce69e6453a9c4f3d248e3a0066cfbcd1f4a2088a8bf0a162.md'
os.makedirs('assets/src', exist_ok=True)
shutil.copyfile(src, 'assets/src/腾讯会议文字记录_t233.md')
shutil.copyfile('index.html', '_work/t232/index.html.before_t233')
shutil.copyfile('assets/css/pm_mentor_t232.css', '_work/t232/pm_mentor_t232.css.before_t233')
t = open(src, encoding='utf-8').read()
lines = t.split('\n')
if lines and lines[-1] == '':
    lines = lines[:-1]
out = []
for l in lines:
    if l.strip() == '':
        out.append('<div class="pm-tr-gap" aria-hidden="true"></div>')
    elif re.match(r'^.+\(\d\d:\d\d:\d\d\):\s*$', l):
        out.append('<p class="pm-tr-line pm-tr-spk">' + html.escape(l, quote=False) + '</p>')
    else:
        out.append('<p class="pm-tr-line">' + html.escape(l, quote=False) + '</p>')
doc = '\n                  '.join(out)
s = open('index.html', encoding='utf-8').read()
a = s.index('            <div class="pm-col pm-left"')
b = s.index('            <div class="pm-col pm-right"')
left = '''            <div class="pm-col pm-left" aria-label="腾讯会议文字记录（竖版会议纪要页）">
              <figure class="pm-doc" data-slot="meeting-transcript">
                <div class="pm-doc-head">
                  <span class="pm-doc-kicker">腾讯会议纪要</span>
                </div>
                <div class="pm-transcript">
                  ''' + doc + '''
                </div>
              </figure>
            </div>
'''
s = s[:a] + left + s[b:]
open('index.html', 'w', encoding='utf-8').write(s)
print('lines rendered', len(lines))
