# 사용법: python build.py  →  src/ 의 파일들을 합쳐 index.html 한 개를 만든다 (압축·난독화 없음)
import glob, os
root = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(root, 'src', '')
read = lambda f: open(f, encoding='utf-8').read()
css, body = read(src + 'style.css'), read(src + 'body.html')
js = '\n'.join(read(f) for f in sorted(glob.glob(src + '[01]*.js')))
html = f'''<!DOCTYPE html>
<html lang="en" translate="no">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0d63b4">
<meta name="google" content="notranslate">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-192.png">
<link rel="manifest" href="manifest.webmanifest">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<title>Splash English</title>
<meta name="description" content="A swimming game for kids who learn English. Answer in English, swim faster, and race puppies from all over the world!">
<meta name="claude:search" content="Splash English is a kids English swimming game. A puppy that can only doggy paddle joins Coach Bean's Swim School, learns freestyle, backstroke, breaststroke, butterfly and diving by answering English questions (pictures, listening, spelling, sentences, riddles), then races puppies from all over the world with water balloons, jellyfish and other items, a penguin referee with GO and STOP signs, yellow and red cards, sinking and rescue, and a ten-chapter story in 3D. Everything on screen is in English with picture hints. 어린이 수영 영어 게임">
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
