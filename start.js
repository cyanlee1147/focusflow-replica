// 啟動：有登入中的工作階段就接續
(async()=>{const s=READY&&SS(LKEY);if(s)try{await enter(s.token,s.role)}catch(e){LV=null;if(/重新登入/.test(e.message))SS(LKEY,null)}render()})();
