import {mountSmoke,ORIGIN,INTAKE_PROOF_PATH} from './smoke.mjs';
export const ENDPOINT='https://remoterack-intake.onrender.com/__rr/intake-proof-smoke';
const KEY=/^[a-f0-9]{64}$/;
const PROOF=/^[A-Za-z0-9._~+/:=-]{24,2048}$/;
const SITEKEY=/^[A-Za-z0-9_-]{16,128}$/;
export function createIntakeSmokeVerifier(fetchImpl,takeKey){
  let spent=false;
  return async proof=>{
    if(spent)return false;
    const key=takeKey();
    spent=true;
    if(typeof key!=='string'||!KEY.test(key)||typeof proof!=='string'||!PROOF.test(proof))return false;
    try{
      const result=await fetchImpl(ENDPOINT,{method:'POST',mode:'cors',credentials:'omit',
        redirect:'error',cache:'no-store',referrerPolicy:'no-referrer',
        headers:{'Content-Type':'application/json','X-RR-Smoke-Key':key},
        body:JSON.stringify({proof}),signal:AbortSignal.timeout(44000)});
      if(result.status!==200)return false;
      const payload=await result.json();
      return payload!==null&&typeof payload==='object'&&!Array.isArray(payload)&&Object.keys(payload).length===1&&payload.ok===true;
    }catch(_){return false;}
  };
}
export function configurePage({doc,location,fetchImpl,mount=mountSmoke}){
  if(location?.origin!==ORIGIN||location.pathname!==INTAKE_PROOF_PATH||location.search||location.hash||
      typeof fetchImpl!=='function')return false;
  const [sitekey,access,configure,button,status,container]=['sitekey','access','configure','start','status','widget'].map(id=>doc.getElementById(id));
  if([sitekey,access,configure,button,status,container].some(node=>!node))return false;
  // Drop prefilled/restored input and clear the access key on page exit.
  access.type='password';access.autocomplete='off';access.value='';access.disabled=false;
  doc.defaultView?.addEventListener('pagehide',()=>{access.value='';});
  configure.disabled=false;
  configure.addEventListener('click',()=>{
    if(configure.disabled)return;
    if(!SITEKEY.test(sitekey.value.trim())||!KEY.test(access.value)){
      status.textContent='공개 사이트 키와 테스트 접근 키를 확인해 주세요.';return;
    }
    const verify=createIntakeSmokeVerifier(fetchImpl,()=>{
      const key=access.value;access.value='';access.disabled=true;return key;
    });
    if(!mount({enabled:true,mode:'intake-proof',location,doc,button,status,container,sitekey:sitekey.value.trim(),verify}))return;
    configure.disabled=true;sitekey.disabled=true;
    button.addEventListener('click',event=>{
      if(access.disabled||!KEY.test(access.value)){
        event.stopImmediatePropagation();
        status.textContent=access.disabled?'이 페이지의 테스트 시도를 이미 사용했어요.':'테스트 접근 키를 입력한 뒤 시작해 주세요.';
      }
    },true);
  });
  return true;
}
if(typeof document!=='undefined'&&typeof window!=='undefined')
  configurePage({doc:document,location:window.location,fetchImpl:window.fetch.bind(window)});
