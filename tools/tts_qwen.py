# Step 1 of 2 for the teenager voices: makes the Qwen3-TTS clips that tts.py then puts into the mp3 files.
# Run with the Qwen environment:  ~/qwen-tts/.venv/bin/python tools/tts_qwen.py
# Only makes clips for audio files that do not exist yet and are not in the cache.
import json, os, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from qvoice import qwen_voice, cache_path, REFS, REF_TEXT, CACHE
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
items = json.loads(subprocess.check_output(['node', os.path.join(root, 'tools', 'texts.js')]))
todo = []
for it in items:
    if os.path.exists(os.path.join(root, 'audio', it['h'] + '.mp3')): continue
    for pt in it.get('parts', []):
        qv = qwen_voice(pt['v'])
        if qv and not os.path.exists(cache_path(qv, pt['t'])) and (qv, pt['t']) not in todo: todo.append((qv, pt['t']))
print('clips to make:', len(todo), flush=True)
if not todo: sys.exit()
import torch, soundfile as sf
from qwen_tts import Qwen3TTSModel
os.makedirs(CACHE, exist_ok=True)
m = Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-0.6B-Base', device_map='cpu', dtype=torch.float32)  # float32: bfloat16 is ~30x slower on a Mac CPU
prompts = {}
for i, (qv, t) in enumerate(todo, 1):
    if qv not in prompts: prompts[qv] = m.create_voice_clone_prompt(ref_audio=os.path.join(REFS, qv + '.wav'), ref_text=REF_TEXT[qv])
    s = time.time(); w, sr = m.generate_voice_clone(text=t, language='English', voice_clone_prompt=prompts[qv])
    sf.write(cache_path(qv, t), w[0].astype('float32'), sr)
    print(f'{i}/{len(todo)} {qv} {round(time.time() - s)}s {t[:50]}', flush=True)
