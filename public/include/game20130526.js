/*function hotkey(evt)
{
	if(document.activeElement.tagName != 'INPUT'){
		evt = (evt) ? evt : ((window.event) ? window.event : '');
		var ky = evt.keyCode ? evt.keyCode : evt.which;
		if(!evt.ctrlKey && !evt.altKey && !evt.shiftKey){
			if(ky==90){
				$('submit').click();
			}
		}
	}
}*/

var ms;
hotkey_ok = true;
refchat_ok = true;
function hotkey(evt)
{
	if(hotkey_ok){
    const focus=document.activeElement;
    if(evt?.defaultPrevented||evt?.isComposing||evt?.metaKey||
      focus?.isContentEditable||focus?.closest('input,textarea,select,[role=textbox],[role=combobox],[popover]:popover-open'))return;
		evt = (evt) ? evt : ((window.event) ? window.event : '');
		var ky = evt.keyCode ? evt.keyCode : evt.which;
		flag=1;//是否完成冷却
		if (ms!=undefined) {
			if (ms>0) flag=0;
		}
		//双字母id=冷却时间内不可执行的操作 单字母可以执行
		if(!evt.ctrlKey && !evt.altKey && !evt.shiftKey){
			if(ky==90){
				flag==1 ? hotkey_click('zz') : hotkey_click('z');
			}
			else if(ky==65){
				flag==1 ? hotkey_click('aa') : hotkey_click('a');
			}
			else if(ky==83){
				flag==1 ? hotkey_click('ss') : hotkey_click('s');
			}
			else if(ky==68){
				flag==1 ? hotkey_click('dd') : hotkey_click('d');
			}
			else if(ky==81){
				flag==1 ? hotkey_click('qq') : hotkey_click('q');
			}
			else if(ky==87){
				flag==1 ? hotkey_click('ww') : hotkey_click('w');
			}
			else if(ky==69){
				flag==1 ? hotkey_click('ee') : hotkey_click('e');
			}
			else if(ky==88){
				flag==1 ? hotkey_click('xx') : hotkey_click('x');
			}
			else if(ky==67){
				flag==1 ? hotkey_click('cc') : hotkey_click('c');
			}
			else if(ky==73){
				flag==1 ? hotkey_click('ii') : hotkey_click('i');
			}
			else if(ky==80){
				flag==1 ? hotkey_click('pp') : hotkey_click('p');
			}
			else if(ky==86){
				hotkey_click('v');
			}
			else if(ky >= 49 && ky <= 54){
				var kc=(ky-48).toString();
				flag==1 ? hotkey_click(kc+kc) : hotkey_click(kc);
			}
		}
	}
}

function hotkey_click(hkid){
	const modal=document.querySelector('dialog:modal');
  const lookup=id=>modal?modal.querySelector('[id="'+id+'"]'):$(id);
  var hk=lookup(hkid);
	if (hk) hk.click();
	else if ((hkid == 'zz' || hkid == 'z' || hkid == 'x') && lookup('zx')) lookup('zx').click();
	else if (hkid.length > 1) {
		hk = lookup(hkid.substr(0,1));
		if (hk) hk.click();
	}
}

//update time
function updateTime(timing,mode)
{
	if(timing){
		t = timing;
		tm = mode;
		h = Math.floor(t/3600);
		m = Math.floor((t%3600)/60);
		s = t%60;
		// add a zero in front of numbers<10
		h=checkTime(h);
		m=checkTime(m);
		s=checkTime(s);
		$('timing').innerHTML = h + ':' + m + ':' +s;
		tm ? t++ : t--;
		setTimeout(function(){updateTime(t,tm)},1000);
	}
	else{
		window.location.reload();
	}
}


function demiSecTimer(){
	if($('timer') && ms>=itv)	{
		ms -= itv;
		var sec = Math.floor(ms/1000);
		var dsec = Math.floor((ms%1000)/100);
		$('timer').innerHTML = sec + '.' + dsec;
	}	else {
		ms = 0;
		clearInterval(timerid);
		delete timerid;
	}
}

function demiSecTimerStarter(msec){
	itv = 100;//by millisecend
	ms = msec;
	timerid = setInterval(demiSecTimer,itv);
}

function itemmixchooser(){
	for(i=1;i<=6;i++){
		var mname = 'mitm'+i;
		if($(mname) != null){
			if($(mname).checked){
				$(mname).value=i;
			}
		}
	}
	if($('change_emr') != null && $('change_emr').checked) $('change_emr').value=1;
	if($('change_emax') != null && $('change_emax').checked) $('change_emax').value=1;
}

//icon select
//function iconMover(){
//	gd = document.valid.gender[0].checked ? 'm' : 'f';
//	inum = document.valid.icon.selectedIndex;
//	$('iconImg').innerHTML = '<img src="img/' + gd + '_' + inum + '.gif" alt="' + inum + '">';
//}
function userIconMover(){
	var attr = $('male').checked ? 'data-m' : 'data-f';
	var select = $('icon'), image = $('userIconImg').querySelector('img');
	for (var i = 0; i < select.options.length; i++) {
		var option = select.options[i];
		option.disabled = option.hidden = !option.hasAttribute(attr);
	}
	if (select.selectedIndex < 0 || select.options[select.selectedIndex].disabled) select.value = '0';
	image.src = select.options[select.selectedIndex].getAttribute(attr);
	image.alt = select.value;
}
function dniconMover(){
	dngd = $('male').checked ? 'm' : 'f';
	dninum = $('dnicon').selectedIndex;
	$('dniconImg').innerHTML = '<img src="img/' + dngd + '_' + dninum + '.gif" alt="' + dninum + '">';
}
function IconMover(idiv,islct,ipre){
	inum = $(islct).selectedIndex;
	$(idiv).innerHTML = '<img src="img/' + ipre + '_' + inum + '.gif" alt="' + inum + '">';
}

function showNotice(sNotice) {
	$('notice').innerText = sNotice;
}

function sl(id) {
	$(id).checked = true;
}

//function postCommand(){
//	$('submit').disabled = true;
//	var oXmlHttp = zXmlHttp.createRequest();
//	var sBody = getRequestBody(document.forms['gamecmd']);
//	oXmlHttp.open("post", "command.php", true);
//	oXmlHttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
//	oXmlHttp.onreadystatechange = function () {
//		if (oXmlHttp.readyState == 4) {
//			if (oXmlHttp.status == 200) {
//				showGamedata(oXmlHttp.responseText);
//				$('submit').disabled = false;
//			} else {
//				showNotice(oXmlHttp.statusText);
//			}
//		}
//	};
//	oXmlHttp.send(sBody);
//}
//
//function showGamedata(sGamedata){
//	gamedata = sGamedata.parseJSON();
//	if(gamedata['url']) {
//		window.location.href = gamedata['url'];
//	} else if(!gamedata['main']) {
//		//window.location.href = 'index.php';
//		$('notice').innerHTML = sGamedata;
//	}
//	//timer = 0;
//	for(var id in gamedata) {
//		if(id == 'toJSONString' || id == 'timer') {
//			continue;
//		} else if(gamedata[id]){
//			if(id == 'team'){
//				$('team').value = gamedata['team'];
//			}else{
//				$(id).innerHTML = gamedata[id];
//			}
//		} else{
//			$(id).innerHTML = '';
//		}
//
//	}
//	if(gamedata['timer'] && typeof(timerid)=='undefined'){
//		demiSecTimerStarter(gamedata['timer']);
//	}
//}

//function postRegCommand(){
//	$('post').disabled = true;
//	$('reset').disabled = true;
//	var oXmlHttp = zXmlHttp.createRequest();
//	var sBody = getRequestBody(document.forms['reg']);
//	oXmlHttp.open("post", "register.php", true);
//	oXmlHttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
//	oXmlHttp.onreadystatechange = function () {
//		if (oXmlHttp.readyState == 4) {
//			if (oXmlHttp.status == 200) {
//				$('post').disabled = false;
//				$('reset').disabled = false;
//				showRegdata(oXmlHttp.responseText);
//			} else {
//				showNotice(oXmlHttp.statusText);
//			}
//		}
//	};
//	oXmlHttp.send(sBody);
//}
//
//function showRegdata(sRegdata){
//	regdata = sRegdata.parseJSON();
//	for(var id in regdata) {
//		if(id == 'toJSONString') {
//			continue;
//		} else if(regdata[id]){
//			$(id).innerHTML = regdata[id];
//		} else{
//			$(id).innerHTML = '';
//		}
//	}
//}

//function showNews(n){
//	var oXmlHttp = zXmlHttp.createRequest();
//
//	oXmlHttp.open("post", "news.php", true);
//	oXmlHttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
//	oXmlHttp.onreadystatechange = function () {
//		if (oXmlHttp.readyState == 4) {
//			if (oXmlHttp.status == 200) {
//				showNewsdata(oXmlHttp.responseText);
//			} else {
//				showNotice(oXmlHttp.statusText);
//			}
//		}
//	};
//	oXmlHttp.send('newsmode=' + n);
//}
//
//function showNewsdata(newsdata) {
//	news = newsdata.parseJSON();
//	if(news['msg']){
//		newchat = '';
//		for(var nid in news['msg']) {
//			if(nid == 'toJSONString') {continue;}
//			newchat += news['msg'][nid];
//		}
//		$('newsinfo').innerHTML = newchat;
//	} else {
//		$('newsinfo').innerHTML = news;
//	}
//}

//function showAlive(mode){
//	//window.location.href = 'alive.php?alivemode=' + mode;
//
//	var oXmlHttp = zXmlHttp.createRequest();
//
//	oXmlHttp.open("post", "alive.php", true);
//	oXmlHttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
//	oXmlHttp.onreadystatechange = function () {
//		if (oXmlHttp.readyState == 4) {
//			if (oXmlHttp.status == 200) {
//				showAlivedata(oXmlHttp.responseText);
//			} else {
//				showNotice(oXmlHttp.statusText);
//			}
//		}
//	};
//	oXmlHttp.send('alivemode=' + mode);
//}
//function showAlivedata(alivedata) {
//	alive = alivedata.parseJSON();
//	$('alivelist').innerHTML = alive;
//}
var lastRun = 0; var delay = 50;
function useClub24Card(slot) {
	var message = '——你确定要正式入伙吗？「神骰叛军」会接管你的一切：移动会把你丢到别处、捡到的东西属性全是乱的、商店价格与强化合成全听天由命。本社团不保证任何游戏体验。你依然坚持入伙吗？'
		+ '\n\n「想好了吗？一旦入伙，骰子可不会听你的指挥——你的世界会变得和那首歌一样疯狂，而我不保证你还能好好玩下去。这样也要来吗？」——瑞克·拉玛尔';
	if(!window.confirm(message)) return false;
	return postCmd('gamecmd','command.php',{data:{mode:'command',command:'itm'+slot,c24_confirm:'1'}});
}

// 可选请求参数保持旧的两参数调用兼容；强制对话可安全覆盖临时页面的 mode/command。
// Optional request settings preserve legacy calls while mandatory dialogues can safely override mode/command.
function postCmd(formName,sendto,options){
	var requestOptions = options || {};
	var requestFinished = false;
	function finishSuccess() {
		if(requestFinished) return;
		requestFinished = true;
		if(typeof requestOptions.onSuccess == 'function') requestOptions.onSuccess();
	}
	function finishError(kind, message) {
		if(requestFinished) return;
		requestFinished = true;
		if(typeof requestOptions.onError == 'function') {
			requestOptions.onError({kind: kind, message: message});
		} else if(typeof showNotice == 'function') {
			showNotice(message);
		}
	}

	var formElement = document.forms[formName];
  const restoreChecks=recipeSelection(formElement);
	if(!formElement) {
		finishError('form', '找不到指令表单。');
		return false;
	}

	var now = Date.now();
	if(!requestOptions.bypassDelay && lastRun && now - lastRun < delay) {
		finishError('throttled', '指令提交过快，请稍后重试。');
		return false;
	}

	var oXmlHttp;
	var sBody;
	try {
		oXmlHttp = zXmlHttp.createRequest();
		sBody = getRequestBody(formElement, requestOptions.data);
		oXmlHttp.open("post", sendto, true);
		oXmlHttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
		if(requestOptions.timeout && requestOptions.timeout > 0) {
			// 老旧 XMLHttpRequest 实现可能不支持 timeout；仍允许请求继续并由对话层后备计时恢复。
			// Older XMLHttpRequest implementations may not support timeout; let the dialogue fallback timer recover instead.
			try {
				oXmlHttp.timeout = requestOptions.timeout;
			} catch(timeoutError) {}
		}
	} catch(requestError) {
		finishError('setup', '无法建立指令请求：' + requestError.message);
		return false;
	}

	lastRun = now;
	oXmlHttp.onreadystatechange = function () {
		if (oXmlHttp.readyState != 4) return;
		if (oXmlHttp.status == 200) {
			if (oXmlHttp.responseText != '') {
				try {
					if(showData(oXmlHttp.responseText) === false) {
						finishError('response', '服务器返回了无效的指令结果。');
					} else {
						restoreChecks?.();
          finishSuccess();
					}
				} catch(responseError) {
					finishError('parse', '无法处理服务器响应：' + responseError.message);
				}
			} else {
				finishError('empty', '服务器没有返回指令结果。');
			}
		} else {
			finishError('http', oXmlHttp.statusText || ('请求失败（HTTP ' + oXmlHttp.status + '）。'));
		}
	};
	oXmlHttp.onerror = function () {
		finishError('network', '网络请求失败。');
	};
	oXmlHttp.onabort = function () {
		finishError('abort', '指令请求已中断。');
	};
	oXmlHttp.ontimeout = function () {
		finishError('timeout', '指令请求超时。');
	};
	try {
		oXmlHttp.send(sBody);
	} catch(sendError) {
		finishError('send', '无法发送指令请求：' + sendError.message);
		return false;
	}
	return true;
}

// 传统界面只保留一个视频。湾城内往返复用短片，离开地图组即释放。
function initLocationVideo(video) {
	var motion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
	var clips = Object.create(null), scene = '', timer, pending, revision = 0;
	video.muted = true;

	function detach() {
		video.hidden = true;
		if (!video.hasAttribute('src')) return;
		video.pause();
		video.removeAttribute('src');
		video.load();
	}

	function play(id) {
		var result = video.play();
		if (!result) video.hidden = false;
		else result.then(function () {
			if (id === revision) video.hidden = false;
		}, function () {
			if (id === revision) detach();
		});
	}

	function refresh() {
		var id = ++revision;
		clearTimeout(timer);
		if (pending) pending.abort();
		pending = null;
		if (!scene || document.hidden || (motion && motion.matches)) {
			video.pause();
			video.hidden = true;
			return;
		}
		if (video.hasAttribute('src')) return play(id);

		// 途经时只显示静帧。异步请求或播放结束时可能已到另一地点。
		timer = setTimeout(function () {
			var url = 'img/location/' + scene + '.mp4';
			if (clips[url]) {
				video.src = clips[url];
				return play(id);
			}
			pending = window.AbortController ? new AbortController() : null;
			fetch(url, pending ? {signal: pending.signal} : {}).then(function (response) {
				if (!response.ok) throw new Error('HTTP ' + response.status);
				return response.blob();
			}).then(function (blob) {
				if (id !== revision) return;
				pending = null;
				video.src = clips[url] = URL.createObjectURL(blob);
				play(id);
			}).catch(function () {
				if (id === revision) pending = null; // 保留静帧
			});
		}, 500);
	}

	function change(next) {
		if (scene === next) return;
		detach();
		if (scene && scene.split('/')[0] !== next.split('/')[0]) {
			for (var url in clips) URL.revokeObjectURL(clips[url]);
			clips = Object.create(null);
		}
		scene = next;
		refresh();
	}
	video.addEventListener('error', detach);
	document.addEventListener('visibilitychange', refresh);
	if (motion && motion.addEventListener) motion.addEventListener('change', refresh);
	else if (motion && motion.addListener) motion.addListener(refresh);
	window.addEventListener('pagehide', function (event) {
		if (!event.persisted) change('');
	});
	return change;
}

function locationStill(id,scene){
  if(/^(?:source\/(?:stall|empty)|bay\/12\d)$/.test(scene))return scene
  const n=Number(id)
  if(Number.isInteger(n)&&(n>=0&&n<=34||n===134))return String(n)
  return 'source/empty'
}
var changeLocationVideo;
function updateBackgroundImage(locationId, scene, locationName) {
	var bgUrl = 'img/location/' + locationStill(locationId,scene) + '.jpg';
	var image = $('location-image');
	if (image) {
		// 两种地图栏的占位图监听器绑定在原节点上，换图无需重新绑定。
		if (locationName) {
			image.alt = locationName;
			if (image.hasAttribute('data-fallback-label')) image.setAttribute('data-fallback-label', locationName);
		}
		if (image.getAttribute('src') !== bgUrl) image.setAttribute('src', bgUrl);
		return;
	}
	document.body.style.backgroundImage = "url('" + bgUrl + "')";
	document.body.style.backgroundSize = (scene || Number(locationId) === 134) ? 'cover' : 'auto';
	document.body.style.isolation = scene ? 'isolate' : '';
	if (!changeLocationVideo && scene) {
		var video = $('location-video');
		if (!video || !window.fetch || !window.URL || !URL.createObjectURL || !video.canPlayType || !video.canPlayType('video/mp4')) return;
		changeLocationVideo = initLocationVideo(video);
	}
	if (changeLocationVideo) changeLocationVideo(scene || '');
}

var projectionClock;
function refreshProjectionClock() {
	if (projectionClock) clearInterval(projectionClock);
	var clock = $('projection-clock');
	if (!clock) return;
	var seconds = Number(clock.getAttribute('data-remaining'));
	if (!(seconds > 0)) return;
	var until = Date.now() + seconds * 1000;
	projectionClock = setInterval(function() {
		var remaining = Math.max(0, Math.ceil((until - Date.now()) / 1000));
		if (!remaining || clock !== $('projection-clock')) clearInterval(projectionClock);
		clock.textContent = remaining;
	}, 1000);
}

if (document.addEventListener) {
	document.addEventListener('DOMContentLoaded', refreshProjectionClock);
	document.addEventListener('DOMContentLoaded', refreshBGMControls);
}

function showData(sdata){
	shwData = sdata.parseJSON();
	if(shwData['url']) {
		window.location.href = shwData['url'];
		return true;
	}else if(!shwData['innerHTML']) {
		if($('error')) $('error').innerHTML=sdata;
		else if(typeof showNotice == 'function') showNotice('服务器返回了无效响应。');
			//window.location.href = 'index.php';
		return false;
	}else{
		sDv = shwData['value'] || {};
		for(var id in sDv){
			if($(id)!=null){
				$(id).value = sDv[id];
			}
		}
		sDi = shwData['innerHTML'];
		for(var id in sDi){
			if($(id)!=null){
				if(sDi[id] !== ''){
					$(id).innerHTML = sDi[id];
				}else{
					$(id).innerHTML = '';
				}
			}
		}
		if('main' in sDi) {
			refreshProjectionClock();
			dtsRefreshLargePortraits($('main'));
		}
		if('cmd' in sDi || 'ingamebgm' in sDi) refreshBGMControls();
		if(window.PHPDTSPaperdoll) window.PHPDTSPaperdoll.refresh();
		if(shwData['clbpara']) {
			window.clbpara_data = shwData['clbpara'];
			window.clbpara = shwData['clbpara'];
			if(typeof updateQuestPanel === 'function') {
				updateQuestPanel();
			}
			if(typeof updateChargeProgressBars === 'function') {
				updateChargeProgressBars();
			}
			if(typeof updateFireseedTab === 'function') {
				updateFireseedTab();
			}
			if(typeof updateSisPanel === 'function') {
				updateSisPanel();
			}
		}
		sDd = shwData['display'] || {};
		for(var id in sDd){
			if($(id)!=null){

				$(id).style.display = sDd[id];
			}
		}

		if(shwData['locationId'] != null && CURSCRIPT === 'game') {
			updateBackgroundImage(shwData['locationId'], shwData['locationScene'], sDi['pls']);
		}
		if(shwData['weatherId'] != null && window.updateWeatherEffects) {
			window.updateWeatherEffects(shwData['weatherId']);
		}
	}
	if(shwData['timer'] && typeof(timerid)=='undefined'){
		demiSecTimerStarter(shwData['timer']);
	}
	if ($('HsUipfcGhU'))	//ˢ��ҳ����
	{
		window.location.reload();
	}
	if($('open-dialog'))
	{
		dialogid = $('open-dialog').innerHTML;
		var dialogElement = $(dialogid);
		// 对话容器可能因页面切换而暂不存在；避免一次 UI 异常中断后续更新。
		// A dialog host can be absent during a page transition; do not let that interrupt later UI updates.
		if(dialogElement && dialogElement.showModal) showModalDialog(dialogElement);
	}
	return true;
}

// Public entry point used by the shared chat form in all four layouts.
// Refreshes post only a cursor. Never transmit a draft on a polling request.
var refchat=null
var chat=(function(){
  'use strict'
  let timerDelay=15000,newsSequence=0,refreshing=false,again=false,sending=false,retry
  const byId=id=>document.getElementById(id)
  function operation(){
    return Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
  }
  function schedule(){
    clearTimeout(refchat)
    refchat=setTimeout(()=>{
      const mode=byId('sendmode')
      if(mode)update(mode.value==='news'?'news':'ref',timerDelay)
    },timerDelay)
  }
  function append(result,cursor){
    const floor=Number(cursor.value)||0
    const list=byId('chatlist')
    if(!list||!result.msg)return
    // Administrative feedback has no ID. Real chat entries have positive
    // IDs and appear newest-first, including when two replies overlap.
    const rows=result.msg
    const data=Array.isArray(rows)?rows.join(''):Object.keys(rows)
      .map(Number).filter(n=>Number.isSafeInteger(n)&&n>floor)
      .sort((a,b)=>b-a).map(n=>rows[n]).join('')
    if(data)list.insertAdjacentHTML('afterbegin',data)
    if(Number(result.lastcid)>floor)cursor.value=String(result.lastcid)
  }
  async function update(mode,delay){
    const selected=byId('sendmode'),cursor=byId('lastcid')
    if(!cursor||!selected)return
    const news=mode==='news',send=mode==='send'
    const field=byId('chatmsg'),button=byId('send')
    if(send)selected.value='ref'
    if(!news&&!send&&selected.value==='news')return
    if(send&&(sending||!field.value))return
    if(!news&&!send&&(refreshing||sending)){again=true;return}
    const panel=news?byId('newslist'):byId('chatlist')
    const warning=byId(send?'chat-send-issue':'chat-read-issue')
    const turn=news?++newsSequence:0
    clearTimeout(refchat)
    if(Number(delay)>0)timerDelay=Math.max(1000,Number(delay))
    const init={method:'POST',signal:AbortSignal.timeout(20000)}
    if(send){
      const text=field.value,type=document.forms.sendchat.elements.chattype.value
      if(!retry||retry.text!==text||retry.type!==type){
        retry={text,type,id:operation(),body:new URLSearchParams({
          sendmode:'send',lastcid:cursor.value,chattype:type,chatmsg:text
        })}
      }
      sending=button.disabled=true
      init.headers={'X-DTS-Request':retry.id}
      init.body=retry.body
    }else if(news){
      init.body=new URLSearchParams({sendmode:'news'})
    }else{
      refreshing=true
      init.body=new URLSearchParams({sendmode:'ref',lastcid:cursor.value})
    }
    try{
      const response=await fetch(news?'/news.php':'/chat.php',init)
      if(!response.ok)throw Error('Request failed')
      if(news){
        const html=await response.text()
        if(turn!==newsSequence)return
        panel.innerHTML=html
      }else{
        const result=await response.json()
        append(result,cursor)
        if(send){
          if(field.value===retry.text)field.value=''
          retry=undefined
        }
      }
      if(warning)warning.hidden=true
    }catch{
      if(warning&&(!news||turn===newsSequence))warning.hidden=false
    }finally{
      if(send)sending=button.disabled=false
      else if(!news)refreshing=false
      if(!sending&&!refreshing&&again&&selected.value==='ref'){
        again=false
        update('ref',timerDelay)
      }else schedule()
    }
  }
  return update
})()

function openShutManager(oSourceObj,oTargetObj,shutAble,oOpenTip,oShutTip){
	var sourceObj = typeof oSourceObj == "string" ? document.getElementById(oSourceObj) : oSourceObj;
	var targetObj = typeof oTargetObj == "string" ? document.getElementById(oTargetObj) : oTargetObj;
	var openTip = oOpenTip || "";
	var shutTip = oShutTip || "";
	if(targetObj.style.display!="none"){
	   if(shutAble) return;
	   targetObj.style.display="none";
	   if(openTip  &&  shutTip){
	    sourceObj.innerHTML = shutTip;
	   }
	} else {
	   targetObj.style.display="block";
	   if(openTip  &&  shutTip){
	    sourceObj.innerHTML = openTip;
	   }
	}
}

//元素合成界面的ajax效果 仅作美化使用
// A lookup returns both the notebook and a new command form. Keep the
// checked slots in memory for that request only, if the inventory, actor,
// menu and round still have the same server-provided tag.
function recipeSelection(form){
  if(form?.id!=='maincmd'||!form.querySelector('[name=itemindex]'))return
  const tag=document.getElementById('bf-draft')?.value
  if(!tag?.includes(':itemmix.'))return
  const selected=[]
  for(let i=1;i<=6;i++){
    const slot=document.getElementById('mitm'+i)
    if(slot?.checked)selected.push(slot.id)
  }
  return ()=>{
    if(document.getElementById('bf-draft')?.value!==tag)return
    for(const id of selected){
      const slot=document.getElementById(id)
      if(slot?.type==='checkbox'&&!slot.disabled)slot.checked=true
    }
  }
}

// Stored rows use IDs and numeric amounts. The wording and punctuation of
// the summary never feed into the next selection or into the request.
function getEmitmeR(which){
  if(which===1){
    const limit=Number($('emitme_max_r').value)
    $('s_emitme_max').textContent=Math.ceil(Number($('emax').value)*limit/100)
  }else{
    const ratio=Number($('emitme_r').value)
    $('s_emitme_r').textContent=ratio
    $('s_emitms_r').textContent=100-ratio
    $('sr_warning').hidden=ratio>=21&&ratio<=79
  }
}
function selectedElements(){
  const raw=$('emixlist').value
  if(!raw)return []
  const amounts=$('emixnums').value.split('+')
  return raw.split('+').map((id,i)=>[Number(id),Number(amounts[i])])
}
function showElementError(key){
  const msg=$('element-alert')
  msg.textContent=key?msg.closest('.element-plan').dataset[key]:''
  return false
}
function replaceElements(rows,quick=false){
  if(!Array.isArray(rows)||rows.length>6)return showElementError('limit')
  const stock=Array.from({length:6},(_,i)=>Number($('maxe'+i+'num')?.defaultValue||0))
  const summary=[]
  for(const entry of rows){
    if(!Array.isArray(entry)||entry.length!==2)return showElementError('invalid')
    const [id,n]=entry
    if(!Number.isInteger(id)||id<0||id>=6||!Number.isSafeInteger(n)||n<=0)return showElementError('invalid')
    stock[id]-=n
    if(stock[id]<0)return showElementError(quick?'quick':'stock')
    summary.push($('edesc'+id).textContent+' × '+n)
  }
  for(const [id,n] of stock.entries()){
    const input=$('e'+id+'num')
    if(!input)continue
    input.max=String(n)
    input.value=String(n)
    $('estock'+id).textContent='/ '+n
  }
  $('emixlist').value=rows.map(row=>row[0]).join('+')
  $('emixnums').value=rows.map(row=>row[1]).join('+')
  $('emixinfo').textContent=summary.join(' › ')
  $('emixinfotop').hidden=rows.length===0
  showElementError('')
  return true
}
function AddElementsToList(id,value){
  const rows=selectedElements()
  rows.push([id,Number(value)])
  replaceElements(rows)
}
function AddMixElements(recipe){
  replaceElements(recipe,true)
}
function removeElements(all){
  replaceElements(all?[]:selectedElements().slice(0,-1))
}
function validateElements(){
  return $('emixlist').value!==''||showElementError('invalid')
}


function refreshBGMControls() {
	var terminal = $('terminal');
	if (!terminal) return;
	var controls = terminal.querySelectorAll('button[data-bgm]');
	var player = $('gamebgm');
	for (var i = 0; i < controls.length; i++) controls[i].disabled = !player;
	if (!player) {
		if ($('bgmname')) $('bgmname').textContent = '暂无音乐';
		return;
	}
	var song = JSON.parse($('bgmlist').textContent)[Number($('nowbgm').textContent)];
	if ($('bgmname')) $('bgmname').textContent = song.name;
	player.volume = Number($('nowbgmvolume').textContent);
	if ($('volume_num')) $('volume_num').textContent = Math.round(player.volume * 100) + '%';
}

function changeVolume(cv){
	if (!$('gamebgm')) return;
	var v = Number($('nowbgmvolume').textContent);
	v = v+cv;
	v = Math.min(1,v); v = Math.max(0,v); 	v = v.toFixed(2);
	Cookie.setCookie("volume",v, {
		expireHours: 24*30,
		path: "/",
	});
	$('nowbgmvolume').textContent = v;
	$('gamebgm').volume = v;
	if ($('volume_num')) $('volume_num').textContent = Math.round(v*100)+'%';
}

function changeBGM(mode=1){
	if (!$('gamebgm')) return;
	var bgmlist = JSON.parse($('bgmlist').textContent);
	var nowbgm = Number($('nowbgm').textContent);
	nowbgm = nowbgm + mode;
	if(nowbgm < 0){
		nowbgm = bgmlist.length - 1;
	}else{
		nowbgm = nowbgm % bgmlist.length;
	}
	if(bgmlist[nowbgm].url) $('gbgm').src=bgmlist[nowbgm].url; else $('gbgm').removeAttribute('src');
	$('gbgm').type = bgmlist[nowbgm].type;
	$('nowbgm').textContent = nowbgm;
	Cookie.setCookie("nowbgmid",bgmlist[nowbgm].id, {
		path: "/",
	});
	if ($('bgmname')) $('bgmname').textContent = bgmlist[nowbgm].name;
	$('gamebgm').load();
	$('gamebgm').volume = Number($('nowbgmvolume').textContent);
	$('gamebgm').play().catch(function(){});
}

function changePages(mode,cPages)
{
	var nowpage = Number($(mode + 'markpage').innerHTML);
	var endpage = Number($(mode + 'endpage').innerHTML);
	if(nowpage < 0 || nowpage > endpage)
	{
		nowpage = 0;
	}
	var nextpage = nowpage + cPages;
	$(mode + 'markpage').innerHTML = nowpage + cPages;
	$(mode + nowpage).style.display="none";
	$(mode + nextpage).style.display="inline-block";
	$('shooting_previous').style.display = nextpage > 0 ? 'inline-block' : 'none';
	$('shooting_next').style.display = (nextpage >= endpage) ? 'none' : 'inline-block';
	$('shooting_ending').style.display = (nextpage == endpage) ? 'inline-block' : 'none';
}

////////////////////////////////////////////////////////////////////////
///////////////////////////称号技能鼠标悬浮特效////////////////////////////
////////////////////////////////////////////////////////////////////////

function skill_unacquired_mouseover(e)
{
	var children = this.childNodes;
	for (var i = 0; i < children.length; i++)
	{
		var child = children[i];
		if (child.className == 'skill_unacquired')
		{
			child.className = 'skill_unacquired_transparent';
		}
		if (child.className == 'skill_unacquired_hint')
		{
			child.className = 'skill_unacquired_hint_transparent';
		}
	}
}

function skill_unacquired_mouseout(e)
{
	var children = this.childNodes;
	for (var i = 0; i < children.length; i++)
	{
		var child = children[i];
		if (child.className == 'skill_unacquired_transparent')
		{
			child.className = 'skill_unacquired';
		}
		if (child.className == 'skill_unacquired_hint_transparent')
		{
			child.className = 'skill_unacquired_hint';
    	}
	}
}

// 辅助技能按钮使用独立输入，兼容物品发现、尸体等没有相同隐藏字段的页面。
function wheelchairCmd(command) {
	postCmd('gamecmd', 'command.php', {data: {mode: command === 'wc_hunt_act' ? 'revcombat' : 'command', command: command}});
}

function club25Cmd(command, target) {
	var select = document.getElementById('c25-target');
	var count = document.getElementById('c25-count');
	var kind = document.getElementById('c25-kind');
	postCmd('gamecmd', 'command.php', {data: {
		mode: 'club25', command: command,
		c25_target: target === undefined ? (select ? select.value : '') : target,
		c25_count: count ? count.value : 1,
		c25_kind: kind ? kind.value : 'damage'
	}});
}

function club25Open() {
	var panel = document.getElementById('sliding-panel');
	var button = document.getElementById('c25-tab-button');
	if (!panel || !button) return;
	panel.classList.add('open');
	var sideButton = document.getElementById('side-panel-button');
	if (sideButton) sideButton.style.display = 'none';
	showTab('c25-tab', {target: button});
	club25Cmd('board');
}

function club25Net(key) {
	postCmd('gamecmd', 'command.php', {data: {mode: 'revcombat', command: 'bskill_c25_net', c25_net_item: key}});
}

function sisCmd(command, order) {
	postCmd('gamecmd', 'command.php', {data: {
		mode: 'sis', command: command,
		sis_order: order === undefined ? '' : order
	}});
}

