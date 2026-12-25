'use strict';
// Đếm lượt ghé bằng Google Analytics, nạp qua Google Tag Manager. Dùng chung cho các trang trên evilcoder13.github.io.
// Chỉ gửi địa chỉ trang, đã bỏ phần sau dấu ? và #. Không đọc nội dung người dùng nhập. Mở ở nơi khác thì không chạy.
(()=>{
 const me=document.currentScript,GTM='GTM-N5SD8TDM',OFF='dong-dao-khong-do',HIDE='thong-bao-do-da-an';
 if(location.hostname!=='evilcoder13.github.io')return;
 const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},off=get(OFF)==='1';
 if(!off){
  window.dataLayer=window.dataLayer||[];
  const gtag=function(){window.dataLayer.push(arguments)};
  gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  gtag('set',{allow_google_signals:false,page_location:location.origin+location.pathname});
  gtag('js',new Date());
  const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+GTM;document.head.append(s);
 }
 if(get(HIDE)==='1')return;
 const en=me&&me.dataset.lang==='en';
 const T=en?['This site counts visits with Google Analytics.','Your visits are not counted.','Don’t count me','Count me again','Hide this notice']
  :['Trang này đếm lượt ghé bằng Google Analytics.','Lượt ghé của bạn không được đếm.','Đừng đếm tôi','Cho đếm lại','Ẩn dòng này'];
 const box=document.createElement('div'),btn=(t,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.style.cssText='all:unset;cursor:pointer;text-decoration:underline;margin-left:10px;padding:4px 2px';b.onclick=f;return b};
 box.id='stat-note';box.style.cssText='position:fixed;right:8px;bottom:8px;z-index:9999;max-width:calc(100vw - 16px);box-sizing:border-box;padding:5px 10px;border-radius:5px;background:#222;color:#eee;font:13px/1.5 Arial,sans-serif;text-align:left';
 box.append(off?T[1]:T[0],btn(off?T[3]:T[2],()=>{try{off?localStorage.removeItem(OFF):localStorage.setItem(OFF,'1')}catch(e){return}location.reload()}));
 const x=btn('×',()=>{try{localStorage.setItem(HIDE,'1')}catch(e){}box.remove()});x.setAttribute('aria-label',T[4]);x.style.textDecoration='none';box.append(x);
 const add=()=>document.body.append(box);document.body?add():addEventListener('DOMContentLoaded',add);
})();
