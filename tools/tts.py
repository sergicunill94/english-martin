# Generates natural audio for every text with a speaker button.
# Usage: python3 tools/tts.py /path/to/kokoro.onnx /path/to/voices.bin [voice]
import json, os, subprocess, sys, tempfile
import soundfile as sf
from kokoro_onnx import Kokoro
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
model, voices = sys.argv[1], sys.argv[2]
voice = sys.argv[3] if len(sys.argv) > 3 else 'bf_emma'
items = json.loads(subprocess.check_output(['node', os.path.join(root, 'tools', 'texts.js')]))
adir = os.path.join(root, 'audio'); os.makedirs(adir, exist_ok=True)
k = Kokoro(model, voices); made = 0
for it in items:
    out = os.path.join(adir, it['h'] + '.mp3')
    if os.path.exists(out): continue
    if it.get('parts'):
        import numpy as np
        chunks = []
        for pt in it['parts']:
            vv, kid = pt['v'].split(':')[0], pt['v'].endswith(':kid')
            x, sr = k.create(pt['t'], voice=vv, speed=0.95 if kid else 0.9, lang='en-gb' if vv.startswith('b') else 'en-us')
            if kid:  # a child's voice: raise the pitch, keep the speed
                f = 1.28 if vv.startswith(('bm', 'am')) else 1.12
                with tempfile.NamedTemporaryFile(suffix='.wav') as i, tempfile.NamedTemporaryFile(suffix='.wav') as o:
                    sf.write(i.name, x, sr)
                    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', i.name, '-af', f'asetrate={int(sr*f)},aresample={sr},atempo={1/f:.4f}', o.name], check=True)
                    x, _ = sf.read(o.name, dtype='float32')
            chunks += [x, np.zeros(int(sr * 0.6), dtype=x.dtype)]
        a = np.concatenate(chunks)
    else:
        a, sr = k.create(it['t'], voice=voice, speed=0.9, lang='en-gb')
    with tempfile.NamedTemporaryFile(suffix='.wav') as w:
        sf.write(w.name, a, sr)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', w.name, '-ac', '1', '-b:a', '48k', out], check=True)
    made += 1
have = sorted(f[:-4] for f in os.listdir(adir) if f.endswith('.mp3'))
json.dump(have, open(os.path.join(adir, 'index.json'), 'w'))
print(f'made {made}, total {len(have)}')
