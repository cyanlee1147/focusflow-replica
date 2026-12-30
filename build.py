r=lambda f:open(f,encoding='utf-8').read()
js='\n'.join('<script>\n'+r(f)+'</script>' for f in ('config.js','data.js','app.js','live.js','start.js'))
open('index.html','w',encoding='utf-8').write('''<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>FocusFlow 課程復刻練習版</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&family=Space+Grotesk:wght@700&display=swap">
<style>
'''+r('style.css')+'''</style></head><body><div class="bg"></div><div id="app"><p class="emp">載入中</p></div><div class="tag">課程復刻練習版｜原作：北商資管 第 115413 組</div>
'''+js+'''</body></html>''')
