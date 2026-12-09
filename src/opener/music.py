import numpy as np, wave
from scipy.signal import butter, sosfilt
sr=44100; T=74.0; N=int(sr*T); rng=np.random.default_rng(11)
BAR=2.0; BEAT=.5; DROP=40.0; BREAK=60.0; REB=66.0; HIT=70.5
mix=np.zeros((N,2))
def f(n): return 440*2**((n-69)/12)
def put(sig,t0,g=1.0,pan=0.0):
    s=int(t0*sr); e=min(N,s+len(sig))
    if e<=s or s<0: return
    l,r=np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)
    mix[s:e,0]+=sig[:e-s]*g*l*1.41; mix[s:e,1]+=sig[:e-s]*g*r*1.41
def tt(d): return np.arange(int(d*sr))/sr
def lp(x,fc): return sosfilt(butter(2,min(fc,sr/2.2),'low',fs=sr,output='sos'),x)
def hp(x,fc): return sosfilt(butter(2,fc,'high',fs=sr,output='sos'),x)
def bp(x,lo,hi): return sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),x)
def saw(fr,t,k=12): return sum(np.sin(2*np.pi*fr*h*t)/h for h in range(1,k))
PROG=[[45,57,60,64],[41,57,60,65],[48,55,60,64],[43,55,59,62]]   # Am F C G
for b in range(int(T/BAR)):
    t0=b*BAR; c=PROG[b%4]
    if t0<8: lvl,cut=.5,700
    elif t0<DROP: lvl,cut=.5+.45*(t0-8)/(DROP-8), 700+4200*((t0-8)/(DROP-8))**1.3
    elif t0<BREAK: lvl,cut=1.0,5500
    elif t0<REB: lvl,cut=.55,1400
    elif t0<HIT: lvl,cut=.6+.3*(t0-REB)/4.5, 1400+3000*(t0-REB)/4.5
    else: lvl,cut=.0,3000
    if lvl==0: continue
    x=tt(BAR+.8); env=np.minimum(1,x/(.8 if t0<DROP else .25))*np.exp(-np.maximum(0,x-BAR)/.35)
    pad=sum(saw(f(n),x,8)+saw(f(n)*1.005,x,8) for n in c)/(2*len(c)); put(lp(pad*env,cut)*.17*lvl,t0)
    if t0<8 or BREAK<=t0<REB:   # bell piano motif
        for k,n in enumerate([c[3]+12,c[2]+12,c[1]+12,c[2]+12]):
            x=tt(1.6); s=(np.sin(2*np.pi*f(n)*x)+.35*np.sin(4*np.pi*f(n)*x)+.12*np.sin(6*np.pi*f(n)*x))*np.exp(-x*2.4); put(s*.13,t0+k*BEAT,pan=.3-.2*k)
    if 8<=t0<BREAK or REB<=t0<HIT:   # pulse bass
        for k in range(8):
            x=tt(BEAT/2); s=lp(saw(f(c[0]-12),x,10),260+cut/6)*np.exp(-x*6); put(s*.24*lvl,t0+k*BEAT/2)
    if 16<=t0<BREAK or REB+2<=t0<HIT:   # arp
        arp=[c[1]+12,c[2]+12,c[3]+12,c[2]+24]; n16=t0>=DROP
        for k in range(16 if n16 else 8):
            x=tt(.3); s=lp(saw(f(arp[k%4]),x,6),cut)*np.exp(-x*9); put(s*.09*lvl,t0+k*(BEAT/(2 if n16 else 1)),pan=(-.45 if k%2 else .45))
    if 16<=t0<BREAK or REB<=t0<HIT:   # hats
        for k in range(8):
            x=tt(.06); s=hp(rng.standard_normal(len(x)),7000)*np.exp(-x*70); put(s*(.06 if k%2 else .03)*lvl,t0+k*BEAT/2+ (BEAT/2 if False else 0),pan=.25)
    if (24<=t0<36) or (DROP<=t0<BREAK) or (REB+2<=t0<HIT):   # kick
        for k in range(4):
            x=tt(.4); s=np.sin(2*np.pi*np.cumsum(48+130*np.exp(-x*30))/sr)*np.exp(-x*7); put(s*.6*max(lvl,.7),t0+k*BEAT)
    if DROP<=t0<BREAK:   # clap + lead
        for k in (1,3):
            x=tt(.25); s=bp(rng.standard_normal(len(x)),900,3500)*np.exp(-x*18); put(s*.2,t0+k*BEAT)
        mel=[c[3]+12,c[2]+12,c[3]+12,(c[3]+14) if b%2 else (c[1]+12)]
        for k,n in enumerate(mel):
            x=tt(BEAT*.95); s=lp(saw(f(n),x,6)+saw(f(n)*1.006,x,6),3400)*np.minimum(1,x/.02)*np.exp(-x*1.5); put(s*.075,t0+k*BEAT,pan=.15)
# accents on the "AI can …" word hits
for t in (8.15,16.15,24.15,32.15,36.15):
    x=tt(1.5); s=hp(rng.standard_normal(len(x)),2500)*np.exp(-x*3)*.1+np.sin(2*np.pi*np.cumsum(60+90*np.exp(-x*20))/sr)*np.exp(-x*4)*.35; put(s,t)
def roll_riser(t_r,end,g=1.0):
    dur=end-t_r-.2; tm=t_r
    while tm<t_r+dur:
        p=(tm-t_r)/dur; x=tt(.12); s=bp(rng.standard_normal(len(x)),1200,6000)*np.exp(-x*30); put(s*(.05+.27*p**1.5)*g,tm)
        tm+=BEAT/2 if p<.4 else (BEAT/4 if p<.75 else BEAT/8)
    x=tt(dur); nz=rng.standard_normal(len(x)); rs=np.zeros(len(x)); sg=2048
    for i in range(0,len(x),sg):
        fc=400+9000*(i/len(x))**2; rs[i:i+sg]=bp(nz[i:i+sg],fc*.7,min(fc*1.3,20000))
    rs*=np.linspace(0,1,len(x))**2; sw=np.sin(2*np.pi*np.cumsum(200+1400*(x/dur)**2)/sr)*(x/dur)**2; put((rs*.28+sw*.06)*g,t_r)
    a,b2=int((end-.2)*sr),int(end*sr); mix[a:b2]*=np.linspace(1,.05,b2-a)[:,None]
roll_riser(36,DROP); roll_riser(68,HIT,.9)
def impact(t0,g=1.0,d=3.0):
    x=tt(d); boom=np.sin(2*np.pi*np.cumsum(33+85*np.exp(-x*12))/sr)*np.exp(-x*1.5); crash=hp(rng.standard_normal(len(x)),4000)*np.exp(-x*1.2); put(boom*.85*g+crash*.13*g,t0)
impact(DROP); impact(52,.45); impact(HIT,1.1,3.5)
x=tt(3.5); fin=sum(saw(f(n),x,8) for n in [45,52,57,60,64,69])/6*np.exp(-x*.9); put(lp(fin,3200)*.3,HIT)
# "might." sting at 64.5
x=tt(1.2); put(np.sin(2*np.pi*np.cumsum(40+60*np.exp(-x*10))/sr)*np.exp(-x*3)*.5,64.5)
out=mix.copy(); dl=int(BEAT*.75*sr)
for k in range(1,4): out[dl*k:]+=mix[:-dl*k]*(.25**k)*np.array([[.6,1.0]] if k%2 else [[1.0,.6]])
out=np.tanh(out*1.6)/np.tanh(1.6); out/=np.max(np.abs(out))*1.05
fo=int(1.2*sr); out[-fo:]*=np.linspace(1,0,fo)[:,None]; fi=int(.4*sr); out[:fi]*=np.linspace(0,1,fi)[:,None]
w=wave.open('/tmp/vid/music.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok')
