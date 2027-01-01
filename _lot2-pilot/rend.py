import asyncio, sys, json
from playwright.async_api import async_playwright
# usage: rend.py W H json_list_of_views  ; view: {name,eye:[x,y,z],yaw,pitch,ly,lift}
W,H=int(sys.argv[1]),int(sys.argv[2]); views=json.loads(open(sys.argv[3]).read())
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
        pg=await (await b.new_context(viewport={'width':W,'height':H})).new_page()
        await pg.goto("http://127.0.0.1:8822/guide.html",timeout=180000); await pg.wait_for_timeout(12000)
        await pg.add_style_tag(content="header,nav,footer,aside,#move,#plus,#minus,#status,[data-k],#hint{display:none!important} body,main{margin:0!important;padding:0!important} canvas{position:fixed!important;left:0!important;top:0!important;width:100vw!important;height:100vh!important;z-index:9999}")
        await pg.wait_for_timeout(2000)
        for v in views:
            st=dict(eye=v['eye'],yaw=v['yaw'],pitch=v['pitch'],ly=v.get('ly',0.65),lift=v.get('lift',0),cutz=v.get('cutz',1000))
            await pg.evaluate("""s=>{LIFT=s.lift;CUTZ=s.cutz;dist=0;planMode=false;pos=[...s.eye];yaw=s.yaw;pitch=s.pitch;fov=s.ly/0.65;dirty=true;scheduled=false;frame(performance.now());}""",st)
            await pg.wait_for_timeout(400)
            await pg.screenshot(path=f"/home/claude/lot2/frames/{v['name']}.png")
            print('ok',v['name'],flush=True)
        await b.close()
asyncio.run(main())
