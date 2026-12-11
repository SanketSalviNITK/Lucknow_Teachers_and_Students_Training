# Score for the Aggression Management opener: 120 BPM, 62 s, every hit locked to the picture.
import numpy as np, wave
from scipy.signal import butter, sosfilt
sr = 44100; T = 62.0; N = int(sr*T); rng = np.random.default_rng(7)
mix = np.zeros((N, 2)); BEAT = .5
def f(n): return 440*2**((n-69)/12)
def tt(d): return np.arange(int(d*sr))/sr
def lp(v, fc): return sosfilt(butter(2, min(fc, sr/2.2), 'low', fs=sr, output='sos'), v)
def hp(v, fc): return sosfilt(butter(2, fc, 'high', fs=sr, output='sos'), v)
def bp(v, lo, hi): return sosfilt(butter(2, [lo, min(hi, sr/2.2)], 'band', fs=sr, output='sos'), v)
def saw(fr, t, k=10): return sum(np.sin(2*np.pi*fr*h*t)/h for h in range(1, k))
def noise(d): return rng.standard_normal(int(d*sr))
def put(sig, t0, g=1.0, pan=0.0):
    s = int(round(t0*sr)); e = min(N, s+len(sig))
    if e <= s or s < 0: return
    l, r = np.cos((pan+1)*np.pi/4), np.sin((pan+1)*np.pi/4)
    mix[s:e, 0] += sig[:e-s]*g*l*1.41; mix[s:e, 1] += sig[:e-s]*g*r*1.41
def silence(a, b): mix[int(a*sr):int(b*sr)] = 0
# ---------- instruments ----------
def thump(t, g=1):
    x = tt(.4); put(np.sin(2*np.pi*np.cumsum(42+70*np.exp(-x*28))/sr)*np.exp(-x*9)*g, t)
def heartbeat(t, g=1): thump(t, .8*g); thump(t+.19, .55*g)
def kick(t, g=1):
    x = tt(.45); s = np.sin(2*np.pi*np.cumsum(48+140*np.exp(-x*32))/sr)*np.exp(-x*7); s[:300] += noise(300/sr)*np.exp(-np.arange(300)/60)*.3; put(s*.75*g, t)
def snare(t, g=1):
    x = tt(.25); s = bp(noise(.25), 1200, 7000)*np.exp(-x*20)+np.sin(2*np.pi*190*x)*np.exp(-x*30)*.4; put(s*.32*g, t)
def clap(t, g=1):
    x = tt(.3); env = sum(np.exp(-np.maximum(0, x-d)*40)*(x >= d) for d in (0, .012, .024)); put(bp(noise(.3), 900, 4000)*env*.22*g, t)
def hat(t, g=1, pan=.25):
    x = tt(.06); put(hp(noise(.06), 7500)*np.exp(-x*80)*.09*g, t, pan=pan)
def slap(t, g=1, pan=0):           # paper slap: the sound of every cut-out landing
    x = tt(.2); s = bp(noise(.2), 600, 5500)*np.exp(-x*32)+np.sin(2*np.pi*140*x)*np.exp(-x*45)*.6; put(s*.42*g, t, pan=pan)
def taiko(t, g=1):
    x = tt(1.2); s = np.sin(2*np.pi*np.cumsum(70+60*np.exp(-x*18))/sr)*np.exp(-x*4.5)+bp(noise(1.2), 80, 500)*np.exp(-x*14)*.8; put(s*.7*g, t)
def hit(t, g=1, d=2.6):           # cinematic impact
    x = tt(d); boom = np.sin(2*np.pi*np.cumsum(32+90*np.exp(-x*11))/sr)*np.exp(-x*1.6)
    crash = hp(noise(d), 3500)*np.exp(-x*1.4); put((boom*.85+crash*.14)*g, t); taiko(t, .6*g)
def stab(notes, t, g=1, d=.35, cut=2500):
    x = tt(d+.3); env = np.minimum(1, x/.005)*np.exp(-x*(4/d)); put(lp(sum(saw(f(n), x, 9) for n in notes)/len(notes)*env, cut)*.35*g, t)
def pad(notes, t, d, g=1, cut=1200, att=.3):
    x = tt(d+.6); env = np.minimum(1, x/att)*np.exp(-np.maximum(0, x-d)/.25)
    s = sum(saw(f(n), x, 8)+saw(f(n)*1.006, x, 8) for n in notes)/(2*len(notes)); put(lp(s*env, cut)*.16*g, t, pan=0)
def pluck(n, t, g=1, cut=3000, pan=0):
    x = tt(.4); put(lp(saw(f(n), x, 8), cut)*np.exp(-x*11)*.13*g, t, pan=pan)
def bell(n, t, g=1, pan=0):
    x = tt(2.0); s = (np.sin(2*np.pi*f(n)*x)+.4*np.sin(2*np.pi*f(n)*2.01*x)+.15*np.sin(2*np.pi*f(n)*3.02*x))*np.exp(-x*2.6); put(s*.12*g, t, pan=pan)
def rip(t, d=.55, g=1):
    x = tt(d); gate = (rng.random(len(x)) < .3).astype(float); gate = lp(gate, 900)
    s = bp(noise(d), 1400, 9000)*(.35+gate*2.5)*np.minimum(1, x/.01)*np.exp(-x*3.2); put(s*.55*g, t)
def riser(t0, t1, g=1, top=9000):
    d = t1-t0; x = tt(d); nz = noise(d); out = np.zeros(len(x)); sg = 2048
    for i in range(0, len(x), sg):
        fc = 300+top*(i/len(x))**2; out[i:i+sg] = bp(nz[i:i+sg], fc*.7, fc*1.3)
    put(out*np.linspace(0, 1, len(x))**2*.3*g, t0)
def roll(t0, t1, g=1):
    tm = t0
    while tm < t1:
        p = (tm-t0)/(t1-t0); snare(tm, (.25+.85*p**1.6)*g)
        tm += BEAT/2 if p < .35 else (BEAT/4 if p < .7 else BEAT/8)
def revswell(t0, t1, g=1):
    d = t1-t0; x = tt(d); put(hp(noise(d), 2500)*(x/d)**3*.35*g, t0)
def rewind(t0, d):
    x = tt(d); fr = 1800*np.exp(-x*1.8)+120; s = saw(1, 0, 1)*0
    car = np.sin(2*np.pi*np.cumsum(fr)/sr); wob = (np.sin(2*np.pi*np.cumsum(14+10*x)/sr) > 0)*.7+.3
    s = lp(np.sign(car)*.6+car*.4, 3500)*wob*.22+bp(noise(d), 800, 5000)*wob*.12; put(s*np.minimum(1, x/.05), t0)
# ---------- 0–2 s intro: drone + heartbeat ----------
for b in range(int(13/2)+1):
    t0 = b*2; lvl = .45+.5*min(1, t0/13); cut = 300+1700*min(1, t0/13)
    pad([38, 45, 50], t0, 2, g=lvl*1.1, cut=cut, att=.8 if b == 0 else .05)
heartbeat(.25, .9); heartbeat(1.25, 1.0); slap(.5, .6)
for k in range(15): slap(.5+k*.035, .18, pan=(k%3-1)*.3)          # "RECOGNISE THIS?" letters
# ---------- 2–13 s montage ----------
for k in range(int((8-2)/BEAT)): heartbeat(2+k*BEAT, .75)
for k in range(int((13-8)/(BEAT/2))): thump(8+k*BEAT/2, .6+.3*k/20)
OST = [50, 50, 53, 50, 52, 50, 48, 50]
for k in range(int((13-4)/(BEAT/2))):
    t = 4+k*BEAT/2; p = (t-4)/9; pluck(OST[k%8], t, .9+.6*p, cut=700+3500*p, pan=(-.3 if k%2 else .3))
for k in range(int((13-6)/(BEAT/4))): hat(6+k*BEAT/4, .5+1.2*((6+k*BEAT/4)-6)/7, pan=(.3 if k%2 else -.1))
CUTS = [2, 4, 6, 8, 9.5, 11, 12]
for c in CUTS: hit(c, .55, 1.6); stab([38, 50, 53, 57], c, .9, cut=1800); slap(c, .9)
for t in (3.0, 5.0, 7.0): hit(t, .75, 1.8); slap(t, 1.0)            # BANG!, HEY!, MINE!
whoosh_t = 8.5; x = tt(.5); put(bp(noise(.5), 600, 4000)*np.sin(np.pi*x/.5)*.25, whoosh_t)   # notebook flies
hit(9.0, .7, 1.4); slap(9.0, 1.1)                                    # THWACK
for t in (9.5, 10.0, 10.5): slap(t, .8); pluck(74 if t < 10.5 else 77, t, 1.2, 5000)   # phone messages
hit(11.0, .6, 1.2); slap(11.0); hit(11.5, .5, 1)                     # "LEAVE ME ALONE!"
for k in range(22): slap(12.15+k*.025, .1)                           # "...and the quiet ones"
# stutter recap 13–14
for k in range(4): hit(13+k*.25, .5+.12*k, .5); slap(13+k*.25, 1.1); stab([38, 50, 53, 56], 13+k*.25, .8, .15)
riser(12.3, 14, .8); roll(13, 14, .7)
silence(14, 16)
# ---------- 14–16 s: hard silence, two hits ----------
hit(14, 1.15, 1.0); slap(14, 1.2); stab([26, 38, 45, 50], 14, 1.2, .9, 1200)
hit(15, 1.15, 1.0); slap(15, 1.2); stab([26, 38, 46, 50], 15, 1.2, .9, 1200)
revswell(15.3, 16, .9)
# ---------- 16–21 s: underwater iceberg ----------
pad([38, 45, 50, 53], 16, 5, 1.0, 700, .2)
for k, n in enumerate([74, 72, 69, 65, 62, 65, 69, 72]): bell(n, 16+k*.5, .7, pan=(k%2-.5)*.6)
for i in range(18): x = tt(.12); put(np.sin(2*np.pi*np.cumsum(400+900*x/.12)/sr)*np.exp(-x*30)*.06, 16+rng.random()*5, pan=rng.random()-.5)
slap(16.05, .7); slap(16.3, .9)
for i in range(7): slap(18.5+i*.25, .8, pan=(i%2-.5)*.6); pluck(62+[0, 3, 5, 7, 10, 12, 15][i], 18.5+i*.25, 1.0, 2500)
hit(20, .9, 1.8); slap(20, 1.0)
# ---------- 21–28 s: the anger build ----------
slap(21, .8)
CH = {22: [38, 50, 53, 57], 24: [34, 46, 50, 53], 26: [33, 45, 49, 52]}
for t0, ch in CH.items():
    pad(ch, t0, 2, 1.1, 900+(t0-22)*500, .1)
    for k in range(8):
        x = tt(.24); put(lp(saw(f(ch[0]), x, 10), 500+(t0-22)*120)*np.exp(-x*7)*.28, t0+k*BEAT/2)
for k in range(12): kick(22+k*BEAT, .9)
for k in range(24): hat(22+k*BEAT/2+BEAT/4, .9)
roll(24, 28, 1.0); riser(22, 28, 1.1)
x = tt(3); put(np.sin(2*np.pi*np.cumsum(300+900*(x/3)**2)/sr)*(x/3)**1.5*.08, 25)          # rising siren
for t in (22, 23.5, 25, 26, 26.5, 27, 27.25, 27.5, 27.75):
    slap(t, 1.1); taiko(t, .5+.4*(t-22)/6); stab([38, 50, 53, 56], t, .7, .2, 2200)
silence(28, 30)
# ---------- 28–30 s: RIP, "STOP.", tape rewind ----------
rip(28.0, .6, 1.2); hit(28.05, 1.0, 1.2); slap(28.05, 1.2)
rewind(28.5, 1.4)
revswell(28.9, 30, 1.3); x = tt(1.1); put(lp(sum(saw(f(n), x, 8) for n in [50, 54, 57, 62])/4*(x/1.1)**2, 2500)*.25, 28.9)
# ---------- 30–44 s: THE DROP ----------
hit(30, 1.35, 3.0); stab([38, 50, 54, 57, 62, 66], 30, 1.4, .8, 4000)
slap(30, 1.2); slap(30.5, 1.1); hit(30.5, .5, 1); slap(31, 1.2); hit(31, .7, 1.5)
PROG = [[38, 50, 54, 57], [45, 49, 52, 57], [47, 50, 54, 59], [43, 50, 55, 59]]   # D A Bm G
for b in range(7):
    t0 = 30+b*2; ch = PROG[b%4]; half = 33 <= t0 < 38
    pad([n+12 for n in ch[1:]]+[ch[0]+12], t0, 2, 1.0, 3200 if not half else 2200, .05)
    for k in range(8):
        x = tt(.24); put(lp(saw(f(ch[0]), x, 10), 900)*np.exp(-x*6)*.3, t0+k*BEAT/2)
    for k in range(4):
        if not half or k%2 == 0: kick(t0+k*BEAT)
        if (not half and k%2 == 1) or (half and k == 2): clap(t0+k*BEAT)
        hat(t0+k*BEAT+BEAT/2, 1.0)
    if not half:
        arp = [ch[1]+12, ch[2]+12, ch[3]+12, ch[1]+24]
        for k in range(16): pluck(arp[k%4], t0+k*BEAT/4, .8, 5000, pan=(-.4 if k%2 else .4))
MEL = [(33, 74), (33.5, 78), (34, 81), (35, 79), (36, 78), (36.5, 76), (37, 74)]
for t, n in MEL: bell(n, t, 1.0, pan=.2)
for t in (33, 34.5, 36): slap(t, .7); bell(86, t, .6)
for t in (37.9, 38, 39.5, 41, 42.5): slap(t, 1.0); taiko(t, .45)
# ---------- 44–54 s: TODAY ----------
for b in range(5):
    t0 = 44+b*2; ch = PROG[b%4]
    pad([n+12 for n in ch[1:]]+[ch[0]+12], t0, 2, .95, 3000, .05)
    for k in range(8):
        x = tt(.24); put(lp(saw(f(ch[0]), x, 10), 900)*np.exp(-x*6)*.3, t0+k*BEAT/2)
    for k in range(4):
        kick(t0+k*BEAT); hat(t0+k*BEAT+BEAT/2)
        if k%2: clap(t0+k*BEAT)
    arp = [ch[1]+12, ch[2]+12, ch[3]+12, ch[1]+24]
    for k in range(16): pluck(arp[k%4], t0+k*BEAT/4, .7, 4500, pan=(-.4 if k%2 else .4))
for k in range(18): slap(44+k*.035, .2, pan=(k%3-1)*.3)
slap(44.5, .7)
for i in range(6): slap(45+i, 1.0, pan=(-.5 if i%2 else .5)); x = tt(.12); put(np.sin(2*np.pi*1600*x)*np.exp(-x*30)*.12, 45.25+i)   # strip + tick
slap(51, .8)
roll(50, 53.75, .9); riser(50, 53.75, 1.0)
hit(52.5, .8, 1.2)
for k in range(6): slap(52.5+k*.035, .25)
silence(53.75, 54)
# ---------- 54–62 s: TITLE ----------
hit(54, 1.4, 4.0)
x = tt(7.5); fin = sum(saw(f(n), x, 8)+saw(f(n)*1.005, x, 8) for n in [38, 50, 54, 57, 62, 66])/12; put(lp(fin*np.minimum(1, x/.02)*np.exp(-x*.35), 3500)*.32, 54)
for k, n in enumerate([74, 78, 81, 86, 81, 78, 74]): bell(n, 54.5+k*.5, .9, pan=(k%2-.5)*.6)
for k in range(21): slap(54.1+k*.025, .15)
for k in range(9): slap(54.5+k*.04, .18)
for t in (55, 55.4, 56.2): slap(t, .9)
for k in range(12): slap(57.2+k*.03, .2)
# ---------- master ----------
out = mix.copy(); dl = int(.375*sr)
for k in range(1, 3): out[dl*k:] += mix[:-dl*k]*(.18**k)*np.array([[.6, 1.0]] if k%2 else [[1.0, .6]])
out = np.tanh(out*1.5)/np.tanh(1.5); out /= np.max(np.abs(out))*1.04
a = int(59.5*sr); out[a:] *= np.linspace(1, 0, N-a)[:, None]**1.5
fi = int(.05*sr); out[:fi] *= np.linspace(0, 1, fi)[:, None]
w = wave.open('/tmp/vid2/music.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('music ok', T)
