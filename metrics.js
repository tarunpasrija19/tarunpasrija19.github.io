// GA4 for this portfolio only. Keep enhanced measurement off in the web stream.
// No analytics requests until opt-in. Never inspect text fields or forward raw URLs.
(()=>{
  const id=document.currentScript.dataset.stream || '';
  if(!/^G-[A-Z0-9]{6,15}$/.test(id))return;
  const key='portfolio-metrics-v1', stop='ga-disable-'+id;
  const read=()=>{try{return localStorage.getItem(key)}catch{return null}};
  const foot=document.querySelector('footer .wrap');
  const settings=document.createElement('button');
  settings.className='chip';settings.textContent='Analytics privacy';foot.append(settings);
  const notice=document.createElement('aside');
  notice.setAttribute('aria-label','Analytics preferences');
  notice.style.cssText='position:fixed;bottom:12px;left:12px;z-index:101;width:min(460px,calc(100% - 24px));max-height:75vh;overflow:auto;background:var(--panel);color:var(--ink);padding:18px;border:1px solid var(--dim);border-radius:12px;font-size:15px;line-height:1.5;box-sizing:border-box';
  notice.innerHTML='<strong>Allow optional analytics?</strong><p>With your permission, Google Analytics uses cookies to measure visits, approximate location, device, referral source, sections viewed and clicks on projects, résumé and contact options. No message text is collected. Change your choice anytime in the footer.</p><a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" style="color:var(--ice)">Google privacy policy</a><div class="row" style="margin-top:12px"><button class="btn ice">Allow analytics</button><button class="btn ice">Decline analytics</button></div>';
  document.body.append(notice);
  const [yes,no]=notice.querySelectorAll('button');
  let active=false;
  const tag=function(){window.dataLayer.push(arguments)};
  const send=(event,params={})=>{if(active)tag('event',event,{...params,send_to:id})};
  const page=location.origin+location.pathname;
  const projects=['web-app-security-review','credential-exposure-osint','enterprise-project-delivery','threat-detection','identity-governance-pam','multi-cloud-zero-trust','gulf-travel-risk','identity-impersonation-risk'];
  const sections=['about','experience','skills','timeline','security-labs','intelligence-work','professional-case-studies','certifications','training-and-credentials','live-threat-watch','education-and-achievements','console','contact','ai-bot-attack-live-simulation'];
  function start(){
    if(active)return;
    active=true;window[stop]=false;window.dataLayer=window.dataLayer||[];
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    let ref='';
    try{const u=new URL(document.referrer);if(u.protocol==='https:')ref=u.origin+'/'}catch{}
    const params=new URLSearchParams(location.search);
    const source=params.get('utm_source');
    const campaign=['linkedin','naukri','indeed','resume','github','deloitte_application','ey_application','portfolio'].includes(source)?
      {campaign_source:source,campaign_medium:'referral',campaign_name:'portfolio'}:{};
    tag('config',id,{send_page_view:false,page_location:page,page_referrer:ref,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none',cookie_expires:7776000,...campaign});
    send('page_view',{page_location:page,page_referrer:ref});
    const js=document.createElement('script');js.async=true;js.referrerPolicy='no-referrer';
    js.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(js);
    const seen=new Set(),pending=new Map();
    function scan(){
      for(const name of sections){
        const el=document.getElementById(name);
        if(!el||seen.has(name))continue;
        const r=el.getBoundingClientRect();
        const visible=!document.hidden&&!document.querySelector('dialog[open]')&&Math.min(innerHeight,r.bottom)-Math.max(0,r.top)>=Math.min(160,r.height/2)&&r.height>0;
        if(!visible){clearTimeout(pending.get(name));pending.delete(name)}
        else if(!pending.has(name))pending.set(name,setTimeout(()=>{seen.add(name);send('section_view',{section_name:name})},1800));
      }
    }
    let queued=false;
    function check(){if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;scan()})}}
    ['scroll','resize','pageshow','visibilitychange'].forEach(k=>window.addEventListener(k,check,{passive:true,capture:true}));
    new MutationObserver(check).observe(document.querySelector('main'),{childList:true});
    const dialogs=new MutationObserver(entries=>{
      for(const {target} of entries){
        if(!target.open)continue;
        if(target.id==='brief')send('recruiter_brief_open');
        if(target.id==='file'){
          const u=target.querySelector('a[href*="github.com/tarunpasrija19/"]');
          const slug=u?.pathname.split('/')[2];
          send('project_open',{project_name:u?.pathname.endsWith('transit-brief.md')?'dubai-transit-brief':projects.includes(slug)?slug:'other'});
        }
      }
      scan();
    });
    document.querySelectorAll('dialog').forEach(d=>dialogs.observe(d,{attributes:true,attributeFilter:['open']}));
    document.addEventListener('click',e=>{
      if(!e.isTrusted)return;
      const b=e.target.closest('a,button');if(!b||notice.contains(b))return;
      if(b.matches('a[download]'))send('resume_click');
      else if(b.matches('[data-copy]'))send('contact_copy_click');
      else if(b.closest('#stabs'))send('simulation_select',{scenario_index:String(b.dataset.w)});
      else if(b.closest('#quick'))send('console_shortcut');
      else if(b.matches('#again,#oplay,#splay,#print,#more,#skin'))send('control_click',{control_name:b.id});
      else if(b.tagName==='A'){
        const host=b.hostname.replace(/^www\./,'');
        if(b.hash==='#contact')send('contact_click');
        else if(host==='github.com'){
          const slug=b.pathname.split('/')[2];
          send('github_click',{project_name:b.pathname.endsWith('transit-brief.md')?'dubai-transit-brief':projects.includes(slug)?slug:'profile'});
        }else if(['linkedin.com','credly.com','nvd.nist.gov'].includes(host))send('outbound_click',{destination:host});
      }
    },true);
    document.querySelector('#mform').addEventListener('submit',()=>send('email_draft'),true);
    scan();
  }
  function clear(){
    active=false;window[stop]=true;
    for(const item of document.cookie.split(';')){
      const name=item.trim().split('=')[0];
      if(/^_ga(?:_|$)/.test(name))document.cookie=name+'=; Max-Age=0; Path=/';
    }
  }
  function choose(allow){
    try{localStorage.setItem(key,allow?'yes':'no')}catch{}
    notice.hidden=true;
    if(allow)start();else{const reload=active;clear();if(reload)location.reload()}
  }
  yes.onclick=()=>choose(true);no.onclick=()=>choose(false);
  settings.onclick=()=>{notice.hidden=false;yes.focus()};
  window.addEventListener('storage',e=>{if((e.key===key||e.key===null)&&e.newValue!=='yes'&&active){clear();location.reload()}});
  notice.hidden=!!read();
  if(read()==='yes')start();
})();
