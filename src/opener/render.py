import asyncio, sys, subprocess, os
from playwright.async_api import async_playwright
FPS=30
async def main(i0,i1):
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1920,'height':1080})
        await pg.goto('file:///tmp/vid/opener.html'); await pg.evaluate("document.fonts.ready")
        await pg.evaluate("document.fonts.load('700 100px Indic','नमस्ते வணக்கம் ਸਤ آداب নমস্কার')"); await pg.wait_for_timeout(800)
        starts=await pg.evaluate("STARTS"); total=await pg.evaluate("TOTAL"); bounds=starts+[total]
        for si in range(i0,i1):
            a,bb=bounds[si],bounds[si+1]; n=round((bb-a)*FPS); tmp=f'/tmp/vid/sc{si:02d}.tmp.mp4'
            ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r',str(FPS),tmp],stdin=subprocess.PIPE)
            for k in range(n):
                await pg.evaluate(f"draw({a+k/FPS})"); ff.stdin.write(await pg.screenshot(type='jpeg',quality=92))
            ff.stdin.close(); ff.wait()
            if ff.returncode==0: os.replace(tmp,f'/tmp/vid/sc{si:02d}.mp4'); print('scene',si,n,'frames',flush=True)
        await b.close()
asyncio.run(main(int(sys.argv[1]),int(sys.argv[2])))
