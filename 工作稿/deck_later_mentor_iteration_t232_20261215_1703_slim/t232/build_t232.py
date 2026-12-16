
import sys
p = 'index.html'
lines = open(p, encoding='utf-8').read().split('\n')
start = next(i for i,l in enumerate(lines) if 'data-page="9"' in l and '<section class="slide' in l)
end = next(i for i in range(start, len(lines)) if lines[i].strip() == '</section>')
bg = lines[start+1:start+55]
assert 'slide-bg' in bg[0], bg[0]
assert bg[-1].strip() == '</div>', bg[-1]
new = ['<section class="slide slide-mentor9m is-active" data-page="9" aria-label="导师指导与项目迭代">'] + bg + [
'',
'          <div class="slide-chrome-top" aria-hidden="true">',
'            <span class="chrome-left">眠语 · 项目全生命周期展示</span>',
'            <span class="chrome-right"><!-- 页号待定：插入后原第 9 页及之后顺延，用户确认后再定 --></span>',
'          </div>',
'',
'          <header class="pm-head">',
'            <h2 class="pm-title">导师指导与项目迭代</h2>',
'            <div class="pm-title-rule" aria-hidden="true"></div>',
'            <p class="pm-sub">在指导中迭代，在探索中成长</p>',
'          </header>',
'',
'          <div class="pm-body">',
'            <div class="pm-col pm-left" aria-label="腾讯会议纪要（竖屏）占位">',
'              <figure class="pm-ph pm-ph-portrait" data-slot="meeting-1">',
'                <span class="pm-ph-icon" aria-hidden="true"></span>',
'                <figcaption class="pm-ph-label">腾讯会议纪要 1</figcaption>',
'                <span class="pm-ph-note">竖屏 · 图片待提供</span>',
'              </figure>',
'              <figure class="pm-ph pm-ph-portrait" data-slot="meeting-2">',
'                <span class="pm-ph-icon" aria-hidden="true"></span>',
'                <figcaption class="pm-ph-label">腾讯会议纪要 2</figcaption>',
'                <span class="pm-ph-note">竖屏 · 图片待提供</span>',
'              </figure>',
'            </div>',
'            <div class="pm-col pm-right" aria-label="微信聊天记录占位">',
'              <figure class="pm-ph pm-ph-wechat" data-slot="wechat">',
'                <span class="pm-ph-icon" aria-hidden="true"></span>',
'                <figcaption class="pm-ph-label">微信聊天记录</figcaption>',
'                <span class="pm-ph-note">图片待提供</span>',
'              </figure>',
'            </div>',
'          </div>',
'',
'          <div class="pm-close">',
'            <span class="pm-close-rule" aria-hidden="true"></span>',
'            <p class="pm-close-t">从方向把握到细节打磨，导师的持续指导帮助团队不断校准思路、完善方案，也推动项目从初步构想逐步走向实际成果。</p>',
'          </div>',
'        </section>']
out = lines[:start] + new + lines[end+1:]
s = '\n'.join(out)
s = s.replace('<link rel="stylesheet" href="assets/css/p09.css" />', '<link rel="stylesheet" href="assets/css/p09.css" />\n  <link rel="stylesheet" href="assets/css/pm_mentor_t232.css" />', 1)
s = s.replace('<section class="slide slide-cover is-active"', '<section class="slide slide-cover"', 1)
open(p,'w',encoding='utf-8').write(s)
print('ok', start, end)
