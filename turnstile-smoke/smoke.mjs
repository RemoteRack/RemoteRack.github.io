export const ORIGIN='https://remoterack.github.io';
export const PATH='/turnstile-smoke/';
export const INTAKE_PROOF_PATH='/turnstile-smoke/intake-proof.html';
export const ACTION='rr_application';
const SCRIPT='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
function loadProvider(doc){
  return new Promise((resolve,reject)=>{
    const script=doc.createElement('script');
    script.src=SCRIPT;
    script.referrerPolicy='no-referrer';
    const deadline=setTimeout(fail,15000);
    function fail(){clearTimeout(deadline);script.remove();reject(Error('widget unavailable'));}
    script.onerror=fail;
    script.onload=()=>{
      clearTimeout(deadline);
      const api=doc.defaultView?.turnstile;
      if(typeof api?.render==='function')resolve(api);else fail();
    };
    doc.head.append(script);
  });
}
export function mountSmoke({enabled=false,location,doc,button,status,container,sitekey,
    verify=null,provider=loadProvider,timeoutMs=120000,mode='proof-only'}={}){
  if(mode!=='proof-only'&&mode!=='intake-proof')return false;
  if(mode==='intake-proof'&&typeof verify!=='function')return false;
  const expectedPath=mode==='intake-proof'?INTAKE_PROOF_PATH:PATH;
  const verifierTimeout=mode==='intake-proof'?46000:8000;
  if(enabled!==true||location?.origin!==ORIGIN||location.pathname!==expectedPath||location.search||location.hash||
      typeof sitekey!=='string'||!/^[A-Za-z0-9_-]{16,128}$/.test(sitekey)||
      !button||!status||!container||typeof provider!=='function'||
      (verify!==null&&typeof verify!=='function')||!Number.isInteger(timeoutMs)||timeoutMs<10||timeoutMs>120000)return false;
  let apiPromise=null;
  status.textContent='준비됐습니다. 버튼을 누르면 Cloudflare 보안 위젯이 열립니다.';
  button.disabled=false;
  button.addEventListener('click',async()=>{
    if(button.disabled)return;
    button.disabled=true;
    status.textContent='보안 위젯을 불러오는 중입니다.';
    let api,id=null,timer;
    try{
      apiPromise??=provider(doc);
      try{api=await apiPromise;}catch(e){apiPromise=null;throw e;}
      status.textContent='보안 확인을 진행해 주세요.';
      await new Promise((resolve,reject)=>{
        let done=false;
        const settle=(ok)=>{if(!done){done=true;ok?resolve():reject(Error('widget unavailable'));}};
        timer=setTimeout(()=>settle(false),timeoutMs);
        id=api.render(container,{sitekey,action:ACTION,language:'ko','response-field':false,
          retry:'never','refresh-expired':'never','refresh-timeout':'never',
          callback:async token=>{
            if(done)return;
            if(typeof token!=='string'||!/^[A-Za-z0-9._~+/:=-]{24,2048}$/.test(token)){settle(false);return;}
            if(!verify){status.textContent='위젯 확인 완료. 서버 검증은 연결되지 않았습니다.';settle(true);return;}
            // The separately reviewed verifier accepts only the proof and returns a boolean.
            // Never put the proof in DOM, storage, a URL, clipboard, telemetry or logs.
            done=true;
            try{
              const verified=await Promise.race([verify(token),new Promise((_,fail)=>{
                clearTimeout(timer);timer=setTimeout(fail,verifierTimeout);
              })]);
              if(verified!==true){reject(Error('verification unavailable'));return;}
              status.textContent='서버 보안 검증까지 확인했습니다.';resolve();
            }catch(_){reject(Error('verification unavailable'));}
          },
          'expired-callback':()=>settle(false),'timeout-callback':()=>settle(false),
          'error-callback':()=>{settle(false);return true;},
        });
      });
    }catch(_){status.textContent='보안 확인을 완료하지 못했습니다. 다시 시작해 주세요.';}
    finally{clearTimeout(timer);if(id!==null)try{api.remove(id);}catch(_){} button.disabled=false;}
  });
  return true;
}
