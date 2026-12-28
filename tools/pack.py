# 소리 묶음 하나로 만들기: [글자 수 4바이트][JSON 차례표 [[이름, 바이트, 밀리초], …]][mp3 조각들]
import struct, json, subprocess, os, tempfile, concurrent.futures as cf
def mp3(wav, kb, sr): return subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', wav, '-ac', '1', '-ar', str(sr), '-c:a', 'libmp3lame', '-b:a', f'{kb}k', '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-'], check=True, stdout=subprocess.PIPE).stdout
def pack(items, out, kb=40, sr=24000):   # items: [(이름, wav 경로, 길이(초))]
    with cf.ThreadPoolExecutor(4) as ex: B = list(ex.map(lambda i: mp3(i[1], kb, sr), items))
    j = json.dumps([[i[0], len(b), round(i[2] * 1000)] for i, b in zip(items, B)], separators=(',', ':')).encode(); open(out, 'wb').write(struct.pack('<I', len(j)) + j + b''.join(B)); return os.path.getsize(out)
