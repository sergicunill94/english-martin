# Teenager voices made with Qwen3-TTS (shared by tts_qwen.py and tts.py; no dependencies).
# The reference clips live outside the repo, in ~/qwen-tts/refs (made once with the VoiceDesign model).
import hashlib, os
HOME = os.path.expanduser(os.environ.get('QWEN_HOME', '~/qwen-tts'))
REFS, CACHE = os.path.join(HOME, 'refs'), os.path.join(HOME, 'cache')
BOY = "Hi! I'm Max. Every Saturday I play football with my friends in the park. Do you like football? It's great fun!"
GIRL = "Hi! I'm Mia. Every Saturday I play football with my friends in the park. Do you like football? It's great fun!"
REF_TEXT = {'teen_boy': BOY, 'teen_boy2': BOY, 'teen_girl': GIRL, 'teen_girl2': GIRL}
# old Kokoro "kid" voices are now teenagers; a second girl/boy in the same dialogue gets the "2" voice
MAP = {'bm_fable:kid': 'teen_boy', 'bf_lily:kid': 'teen_girl', 'bf_alice:kid': 'teen_girl2', 'bm_lewis:kid': 'teen_boy2'}

def qwen_voice(v):
    if v in REF_TEXT: return v
    if v in MAP: return MAP[v]
    if v.endswith(':kid'): return 'teen_boy' if v.startswith(('bm', 'am')) else 'teen_girl'
    return None

def cache_path(qv, text):
    return os.path.join(CACHE, hashlib.md5(f'{qv}|{text}'.encode()).hexdigest() + '.wav')
