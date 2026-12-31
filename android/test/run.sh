#!/bin/bash
# 가상 폰에서: 화면이 꺼지고 잠긴 상태로 "후드"를 들려주고, MAP 이 뜨고 대답하는지 본다
cd "$(dirname "$0")"; P=io.github.kwonyujin119.map; D=/data/data/$P/files; fail=0; ok(){ if [ "$2" = "$3" ]; then echo "통과 $1"; else echo "실패 $1 ($2)"; fail=1; fi; }
wake(){ adb shell dumpsys power | grep -o 'mWakefulness=[A-Za-z]*' | cut -d= -f2; }
look(){ adb forward tcp:9333 localabstract:webview_devtools_remote_$(adb shell pidof $P | tr -d '\r') >/dev/null; node eval.js "JSON.stringify({ready:document.readyState,nat:typeof MapNative,st:(({on,ready,wake})=>({on,ready,wake}))(document.querySelector('.ci.jv')?._j?.state()??{}),chip:document.querySelector('.rs')?.textContent,log:document.querySelector('.radio')?.textContent,inst:document.getElementById('inst')?.textContent,home:!document.getElementById('home').hidden,vis:document.visibilityState,audio:navigator.userActivation?.hasBeenActive})"; }
shot(){ adb exec-out screencap -p > /tmp/s.png; convert /tmp/s.png -resize 360x -quality 60 /tmp/s.jpg; echo "그림 $1 $(base64 -w0 /tmp/s.jpg)"; }
play(){ adb shell "cp /data/local/tmp/$1.raw $D/a.raw; chmod 666 $D/a.raw; touch $D/go; chmod 666 $D/go"; }
adb root; sleep 3; adb wait-for-device; adb install -r "$1"; adb push hood.raw say.raw /data/local/tmp/ >/dev/null
adb shell "pm grant $P android.permission.RECORD_AUDIO; pm grant $P android.permission.POST_NOTIFICATIONS; appops set $P SYSTEM_ALERT_WINDOW allow; am start -n $P/.MainActivity"; sleep 12; shot setup
adb shell "mkdir -p $D; chmod 777 $D"; adb shell "input keyevent KEYCODE_HOME; am start -n $P/.MainActivity"; sleep 4; adb shell input keyevent KEYCODE_BACK; sleep 1; adb shell am start -n $P/.MainActivity; sleep 25; shot open; look; adb logcat -d -s MAPT | tail -25; ok '조용할 때 저절로 안 불림' "$(adb logcat -d -s MAPT | grep -c CALL)" 0
adb shell "locksettings set-pin 1234; input keyevent KEYCODE_SLEEP"; sleep 8; ok "화면 꺼짐" "$(wake)" Asleep; adb logcat -c
adb shell dumpsys window | grep -oE "isKeyguardShowing=[a-z]*|KeyguardServiceDelegate|showing=[a-z]*|mKeyguardOccluded=[a-z]*|occluded=[a-z]*" | sort | uniq -c
adb logcat -c; sleep 10; ok "가만히 있을 때 안 켜짐" "$(wake)" Asleep; play say; sleep 12; ok "다른 말에는 안 켜짐" "$(wake)" Asleep
play hood; sleep 9; ok "후드에 화면 켜짐" "$(wake)" Awake; shot call; look
ok "잠금은 그대로" "$(adb shell dumpsys window | grep -oE ' showing=[a-z]*' | head -1)" " showing=true"
adb shell dumpsys window | grep mCurrentFocus | sort -u; adb logcat -d -s MAPT AndroidRuntime | grep -v score | tail -12; echo "계산 시간(ms) $(adb logcat -d -s MAPT | grep -o 'ms .*' | cut -d' ' -f2 | sort -n | awk '{a[NR]=$1} END{print a[int(NR/2)+1]}')"; adb shell dumpsys window | grep -oE 'showing=[a-z]*|occluded=[a-z]*|mKeyguardOccluded=[a-z]*' | sort | uniq -c; adb logcat -d | grep -iE "SpeechRecognizer|crash detected" | tail -8
sleep 12; look; shot after; adb shell dumpsys activity services $P/.EarService | grep -o isForeground=true
adb logcat -d | grep -E "ANR in|Reason: |Load: |Input dispatching|TOTAL:|% [0-9]+/" | head -14 | sed "s/^/원인 /"
exit $fail
