# 사용법: python build.py  →  src/ 의 파일들을 합쳐 index.html 한 개를 만든다 (압축·난독화 없음)
import glob, os
root = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(root, 'src', '')
read = lambda f: open(f, encoding='utf-8').read()
css, body = read(src + 'style.css'), read(src + 'body.html')
js = '\n'.join(read(f) for f in sorted(glob.glob(src + '[01]*.js')))
html = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0d63b4">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-192.png">
<link rel="manifest" href="manifest.webmanifest">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" crossorigin href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Jua&display=swap">
<title>어푸어푸 잉글리시</title>
<meta name="claude:search" content="어푸어푸 잉글리시는 영어 문제를 맞히면 수영이 느는 어린이 영어 게임이다. 개헤엄밖에 못 하는 강아지가 꼬마 코치 콩이의 수영학교에서 자유형·배영·평영·접영과 잠수를 배우고 세계 강아지 선수들과 시합한다. 그림·듣기·철자·문장·수수께끼 문제, 물풍선·해파리 같은 아이템 공격, 심판 펭귄의 GO/STOP 팻말과 옐로카드·레드카드 퇴장, 물먹기와 가라앉기, 열 장짜리 이야기가 있는 3D 수영 게임. kids English swimming game.">
<style>
{css}</style>
</head>
<body>
{body}
<script>
{js}</script>
</body>
</html>
'''
open(os.path.join(root, 'index.html'), 'w', encoding='utf-8', newline='\n').write(html)
print('built', len(html.encode()) // 1024, 'KB')
