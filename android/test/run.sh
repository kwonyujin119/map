#!/bin/bash
# 가상 폰에서: 화면이 꺼지고 잠긴 상태로 "후드"를 들려주고, MAP 이 뜨고 대답하는지 본다
cd "$(dirname "$0")"; P=io.github.kwonyujin119.map; D=/data/data/$P/files; fail=0; ok(){ if [ "$2" = "$3" ]; then echo "통과 $1"; else echo "실패 $1 ($2)"; fail=1; fi; }
wake(){ adb shell dumpsys power | grep -o 'mWakefulness=[A-Za-z]*' | cut -d= -f2; }
look(){ adb forward tcp:9333 localabstract:webview_devtools_remote_$(adb shell pidof $P | tr -d '\r') >/dev/null; node eval.js "JSON.stringify({ready:document.readyState,nat:typeof MapNative,st:(({on,ready,wake})=>({on,ready,wake}))(document.querySelector('.ci.jv')?._j?.state()??{}),chip:document.querySelector('.rs')?.textContent,log:document.querySelector('.radio')?.textContent,inst:document.getElementById('inst')?.textContent,home:!document.getElementById('home').hidden,vis:document.visibilityState,audio:navigator.userActivation?.hasBeenActive})"; }
shot(){ adb exec-out screencap -p > /tmp/s.png; convert /tmp/s.png -resize 360x -quality 60 /tmp/s.jpg; echo "그림 $1 $(base64 -w0 /tmp/s.jpg)"; }
play(){ adb shell "cp /data/local/tmp/$1.raw $D/a.raw; chmod 666 $D/a.raw; touch $D/go; chmod 666 $D/go"; }
# 막 켜진 가상 폰은 1~2분 동안 몹시 바쁘다. 그때 띄우면 첫 화면을 그리다 멈추므로 차분해질 때까지(최대 3분) 기다린다
for i in $(seq 36); do [ "$(adb shell cat /proc/loadavg | cut -d. -f1)" -lt 3 ] && break; sleep 5; done; echo "기다린 시간 $((i*5))초, 부하 $(adb shell cat /proc/loadavg)"
adb root; sleep 3; adb wait-for-device; adb install -r "$1"; adb push hood.raw say.raw /data/local/tmp/ >/dev/null
# 그래픽 칩이 없는 가상 폰은 3D 를 CPU 로 그려 기계 전체가 멈추곤 한다. 움직임 줄이기를 켜서 앱의 손과 귀만 시험한다
adb shell "settings put global animator_duration_scale 0; settings put global transition_animation_scale 0; settings put global window_animation_scale 0"
adb shell "pm grant $P android.permission.RECORD_AUDIO; pm grant $P android.permission.POST_NOTIFICATIONS; appops set $P SYSTEM_ALERT_WINDOW allow; am start -n $P/.MainActivity"; sleep 12; shot setup
adb shell "mkdir -p $D; chmod 777 $D"; adb shell "input keyevent KEYCODE_HOME; am start -n $P/.MainActivity"; sleep 4; adb shell input keyevent KEYCODE_BACK; sleep 1; adb shell am start -n $P/.MainActivity; sleep 25; shot open; look; adb logcat -d -s MAPT | tail -25; ok '조용할 때 저절로 안 불림' "$(adb logcat -d -s MAPT | grep -c CALL)" 0
# 후드의 손: 웹에서 시킨 일을 폰이 실제로 하는지 본다
act(){ echo "$1 $2 => $(node eval.js "(async()=>{const k=await new Promise(r=>{const o=window.__mapKey;window.__mapKey=x=>{o?.(x);r(x)};MapNative.hello()});const d=window.__mapDid,id=9e6+Math.floor(performance.now());MapNative.busy(k,true);return await new Promise(r=>{window.__mapDid=(i,t)=>{if(i!==id)return d?.(i,t);window.__mapDid=d;r(t)};MapNative.run(${3:-k},id,'$1',JSON.stringify($2));setTimeout(()=>r('답 없음'),${4:-9000})})})()" | cut -c1-900)"; }
top(){ adb shell "dumpsys window | grep -m1 mCurrentFocus; dumpsys activity activities | grep -m1 topResumedActivity" | tr -d '\r' | tr '\n' ' '; }; has(){ if echo "$2" | grep -qE "$3"; then echo "통과 $1"; else echo "실패 $1: $(echo "$2" | cut -c1-500)"; fail=1; fi; }; lacks(){ if echo "$2" | grep -qE "$3"; then echo "실패 $1: $2"; fail=1; else echo "통과 $1"; fi; }
# 시킨 뒤 그 앱이 앞에 나올 때까지 20초까지 본다(느린 가상 폰에서도 정말 열렸는지 가린다)
opens(){ local R T="" t0=$SECONDS; R="$(act "$2" "$3")"; while [ $((SECONDS-t0)) -lt 20 ]; do T="$(top)"; echo "$T" | grep -qE "$4" && break; echo "$R" | grep -qE "찾지 못했습니다|없습니다" && break; sleep 1; done; has "$1 $((SECONDS-t0))초" "$T $(echo "$R" | grep -oE '찾지 못했습니다|앱이 폰에 없습니다')" "$4|찾지|없습니다"; }
back(){ adb shell am start -n $P/.MainActivity >/dev/null; sleep 3; }
adb forward tcp:9333 localabstract:webview_devtools_remote_$(adb shell pidof $P | tr -d '\r') >/dev/null
node eval.js "document.getElementById('insdlg')&&(document.getElementById('insdlg').hidden=true),MapNative.version()"
# 멈춘 기록(앱 주 스레드)을 남겨 앱 탓인지 기계 탓인지 본다
anr(){ adb shell "uptime; pidof $P; for f in \$(ls /data/anr 2>/dev/null | tail -2); do grep -m1 Subject /data/anr/\$f; sed -n '/^\"main\"/,/^\$/p' /data/anr/\$f | head -45; done; logcat -d -b events | grep -E 'am_(anr|kill|proc_died|crash).*$P' | tail -5" | cut -c1-230 | sed "s/^/멈춤($1) /"; }; anr 처음
adb shell "cmd notification allow_listener $P/$P.Notes; settings put secure enabled_accessibility_services $P/$P.Screen; settings put secure accessibility_enabled 1; pm grant $P android.permission.READ_CONTACTS; pm grant $P android.permission.READ_CALENDAR; "; adb shell "su shell cmd notification post -t 은행 T1 '인증번호 482913 입니다'; su shell cmd notification post -t 카카오 T2 '확인 코드 719204'"; sleep 4; adb shell dumpsys notification --noredact | grep -E "NotificationRecord|android.title|flags=" | head -12 | cut -c1-240
has "열쇠 없으면 안 함" "$(act status '{}' "'가짜'" 3000)" "답 없음"
has "배터리 · 허용 상태" "$(act status '{}')" 'battery_percent.*notification_access.{1,4}:true.*screen_access.{1,4}:true'
R="$(act notifications '{}')"; has "알림 읽기" "$R" "인증번호"; lacks "인증번호 가림" "$R" "482913|719204"
opens "사진기" open_app '{name:"사진기"}' "[Cc]amera"; back
# 유튜브가 처음 켜지며 스스로 묻는 알림 허용 창이 앞을 가리지 않게 미리 허용한다
adb shell pm grant com.google.android.youtube android.permission.POST_NOTIFICATIONS
opens "유튜브" open_app '{name:"유튜브"}' "youtube"; back
opens "크롬 검색" open_web '{where:"google",q:"소방"}' "chrome|irefox|rowser"; back
opens "갤러리" open_app '{name:"갤러리"}' "photos|gallery"; back
opens "전화는 번호만" call '{to:"01012345678"}' "dialer"; lacks "걸지 않음" "$(adb shell dumpsys telecom | grep -c 'state=DIALING')" "^[1-9]"; back
opens "문자 초안" message '{to:"01012345678",text:"시험"}' "messaging"; back
has "음량" "$(act device '{action:"volume_set",value:40}')" "40퍼센트"
has "타이머" "$(act timer '{seconds:600,label:"시험"}')" "시작했습니다"; back
has "일정 읽기" "$(act calendar_read '{days:1}')" "ok"
has "설정 앱은 막음" "$(adb shell am start -a android.settings.SETTINGS >/dev/null; sleep 4; act screen_read '{}')" "읽거나 누르지 않습니다"; back
adb shell am start -a android.intent.action.INSERT -t vnd.android.cursor.dir/contact >/dev/null; sleep 5; R="$(act screen_read '{}')"; has "화면 읽기" "$R" "screen"; echo "$R"; shot read
LS=$(echo "$R" | grep -oE '[0-9]+ 목록' | head -1 | cut -d' ' -f1); if [ -n "$LS" ]; then has "목록은 못 누름" "$(act screen_act "{action:'tap',id:$LS}")" "밀기만"; else echo "목록이 없는 화면"; fi
SV=$(echo "$R" | grep -oE '[0-9]+ (단추|목록|켜짐|꺼짐) (Save|저장)' | head -1 | cut -d' ' -f1); if [ -n "$SV" ]; then (act screen_act "{action:'tap',id:$SV}" k 29000 > /tmp/ask) & sleep 4; shot ask; wait $!; has "정해지지 않은 단추는 확인" "$(cat /tmp/ask)" "취소했거나 답하지"; else echo "저장 단추를 못 찾음"; fi
# 다른 앱을 보다가 부른 것처럼 두 번 불러, 화면 읽기가 MAP 이 아니라 보던 앱을 읽는지 본다
for k in 1 2; do adb shell am start -a android.intent.action.INSERT -t vnd.android.cursor.dir/contact >/dev/null; sleep 4; adb shell am start -n $P/.MainActivity -a hood --ez over true -f 0x30000000 >/dev/null; sleep 3; R="$(act screen_read '{}')"; has "보던 앱 읽기 $k" "$R" "app.{1,6}(Contacts|연락처)"; done
anr 손; back; node eval.js "MapNative.stop()" >/dev/null
adb shell "locksettings set-pin 1234; input keyevent KEYCODE_SLEEP"; sleep 8; ok "화면 꺼짐" "$(wake)" Asleep; adb logcat -c
adb shell dumpsys window | grep -oE "isKeyguardShowing=[a-z]*|KeyguardServiceDelegate|showing=[a-z]*|mKeyguardOccluded=[a-z]*|occluded=[a-z]*" | sort | uniq -c
adb logcat -c; sleep 10; ok "가만히 있을 때 안 켜짐" "$(wake)" Asleep; play say; sleep 12; ok "다른 말에는 안 켜짐" "$(wake)" Asleep
play hood; sleep 9; ok "후드에 화면 켜짐" "$(wake)" Awake; shot call; look
ok "잠금은 그대로" "$(adb shell dumpsys window | grep -oE ' showing=[a-z]*' | head -1)" " showing=true"
adb shell dumpsys window | grep mCurrentFocus | sort -u; adb logcat -d -s MAPT AndroidRuntime | grep -v score | tail -12; echo "계산 시간(ms) $(adb logcat -d -s MAPT | grep -o 'ms .*' | cut -d' ' -f2 | sort -n | awk '{a[NR]=$1} END{print a[int(NR/2)+1]}')"; adb shell dumpsys window | grep -oE 'showing=[a-z]*|occluded=[a-z]*|mKeyguardOccluded=[a-z]*' | sort | uniq -c; adb logcat -d | grep -iE "SpeechRecognizer|crash detected" | tail -8
sleep 12; look; shot after; adb shell dumpsys activity services $P/.EarService | grep -o isForeground=true
adb logcat -d | grep -E "ANR in|Reason: |Load: |Input dispatching|TOTAL:|% [0-9]+/" | head -14 | sed "s/^/원인 /"
exit $fail
