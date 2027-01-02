package io.github.kwonyujin119.map;

import android.app.*;
import android.content.*;
import android.content.pm.*;
import android.database.Cursor;
import android.hardware.camera2.*;
import android.location.*;
import android.media.AudioManager;
import android.net.Uri;
import android.os.*;
import android.provider.*;
import android.view.KeyEvent;
import java.text.SimpleDateFormat;
import java.util.*;
import org.json.*;

/** 후드의 손: 웹에서 정해 둔 일만 이름으로 시킬 수 있다. 전화와 문자는 화면만 띄우고, 거는 것과 보내는 것은 사용자가 누른다. */
final class Hands {
    private static final String[][] ALIAS = {{"유튜브", "com.google.android.youtube"}, {"클로드", "com.anthropic.claude"}, {"크롬", "com.android.chrome"}, {"카카오톡", "com.kakao.talk"}, {"카톡", "com.kakao.talk"}, {"네이버지도", "com.nhn.android.nmap"}, {"카카오맵", "net.daum.android.map"}, {"네이버", "com.nhn.android.search"}, {"지메일", "com.google.android.gm"}, {"구글포토", "com.google.android.apps.photos"}, {"플레이스토어", "com.android.vending"}};
    private static final Set<String> FREE = new HashSet<>(Arrays.asList("device", "status", "timer", "alarm"));       // 잠겨 있어도 되는 일
    private final MainActivity a; private final Handler h = new Handler(Looper.getMainLooper());
    private Runnable granted; private Runnable refused;
    interface Done { void go(JSONObject r); }
    Hands(MainActivity a) { this.a = a; }

    static String label(Context c, String p) { try { PackageManager m = c.getPackageManager(); return m.getApplicationLabel(m.getApplicationInfo(p, 0)).toString(); } catch (PackageManager.NameNotFoundException e) { return p; } }
    private static JSONObject ok(Object v) { try { return new JSONObject().put("ok", v); } catch (JSONException e) { return new JSONObject(); } }
    private static JSONObject err(String m) { return Screen.err(m); }
    private static String norm(String s) { return s.toLowerCase(Locale.ROOT).replaceAll("[^0-9a-z가-힣]", ""); }

    void run(String name, JSONObject in, Done cb) {
        boolean locked = a.getSystemService(KeyguardManager.class).isDeviceLocked(); if (!locked || FREE.contains(name)) { go(name, in, cb); return; }
        if (!a.front) { cb.go(err("폰이 잠겨 있습니다.")); return; }
        a.getSystemService(KeyguardManager.class).requestDismissKeyguard(a, new KeyguardManager.KeyguardDismissCallback() { @Override public void onDismissSucceeded() { go(name, in, cb); } @Override public void onDismissCancelled() { cb.go(err("사용자가 잠금을 풀지 않았습니다.")); } @Override public void onDismissError() { cb.go(err("잠금을 풀어야 할 수 있습니다.")); } });
    }
    private static final Set<String> SHOW = new HashSet<>(Arrays.asList("open_app", "open_web", "navigate", "call", "message", "calendar_add", "timer", "alarm"));       // 화면을 띄우는 일
    private void go(String name, JSONObject in, Done cb) {
        if ((SHOW.contains(name) || in.optString("action").matches("wifi|bluetooth")) && !a.started && Screen.me == null && !android.provider.Settings.canDrawOverlays(a)) { cb.go(err("다른 앱이 앞에 있어 띄우지 못했습니다. 후드 부르기 설정에서 다른 앱 위에 표시를 켜면 됩니다.")); return; }
        try { switch (name) {
            case "open_app": cb.go(app(in.optString("name"))); return;
            case "open_web": cb.go(web(in.optString("where"), in.optString("q"))); return;
            case "navigate": drive(in.optString("to"), cb); return;
            case "call": case "message": person(name, in, cb); return;
            case "timer": case "alarm": cb.go(clock(name, in)); return;
            case "device": cb.go(device(in.optString("action"), in.optInt("value", -1))); return;
            case "status": cb.go(ok(status())); return;
            case "calendar_read": need(android.Manifest.permission.READ_CALENDAR, "일정", cb, () -> cb.go(events(in.optInt("days", 1)))); return;
            case "calendar_add": cb.go(event(in)); return;
            case "notifications": if (Notes.me == null) { cb.go(off("알림 읽기")); return; } JSONArray l = Notes.me.list(); cb.go(ok(l.length() == 0 ? "새 알림이 없습니다." : l)); return;
            case "screen_read": case "screen_act": { Screen s = Screen.me; if (s == null) { cb.go(off("화면 조작")); return; } if (a.over && a.front) { a.moveTaskToBack(true); h.postDelayed(() -> go(name, in, cb), 1000); return; } s.begin(); if (name.equals("screen_read")) cb.go(s.read()); else s.act(in, cb::go); return; }
            default: cb.go(err("모르는 일입니다."));
        } } catch (ActivityNotFoundException e) { cb.go(err("그 일을 할 앱이 폰에 없습니다.")); } catch (Exception e) { cb.go(err("하지 못했습니다: " + e.getClass().getSimpleName())); }
    }
    private JSONObject off(String what) { if (a.front) a.startActivity(new Intent(a, SetupActivity.class)); return err(what + " 허용이 꺼져 있습니다. 설정 화면을 띄웠으니 '" + what + "'를 켜 달라고 하세요."); }

    // ── 허용이 필요한 일: 처음 쓸 때 한 번만 묻는다 ──
    private void need(String p, String what, Done cb, Runnable r) {
        if (a.checkSelfPermission(p) == PackageManager.PERMISSION_GRANTED) { r.run(); return; } if (!a.front) { cb.go(err(what + " 허용이 필요합니다. MAP 화면에서 다시 시켜 달라고 하세요.")); return; }
        granted = () -> { try { r.run(); } catch (RuntimeException e) { cb.go(err("하지 못했습니다.")); } }; refused = () -> cb.go(err("사용자가 " + what + " 보기를 허용하지 않았습니다.")); a.requestPermissions(new String[]{p}, 7);
    }
    void permission(boolean yes) { Runnable r = yes ? granted : refused; granted = refused = null; if (r != null) r.run(); }

    // ── 앱 · 웹 열기 ──
    private void start(Intent i) { a.startActivity(i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); }
    private boolean launch(String p) { Intent i = a.getPackageManager().getLaunchIntentForPackage(p); if (i == null) return false; start(i); return true; }
    private boolean tryStart(Intent i) { try { start(i); return true; } catch (ActivityNotFoundException | SecurityException e) { return false; } }
    private JSONObject app(String want) {
        String w = norm(want).replaceAll("(앱|어플|어플리케이션)$", ""); if (w.isEmpty()) return err("앱 이름이 없습니다.");
        if (w.matches("사진기|카메라|camera")) { if (tryStart(new Intent(MediaStore.INTENT_ACTION_STILL_IMAGE_CAMERA))) return ok("사진기를 열었습니다."); }
        if (w.matches("갤러리|사진첩|사진|앨범|gallery")) { if (launch("com.sec.android.gallery3d") || tryStart(new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_APP_GALLERY)) || launch("com.google.android.apps.photos")) return ok("갤러리를 열었습니다."); }
        if (w.matches("전화|전화기")) { start(new Intent(Intent.ACTION_DIAL)); return ok("전화 화면을 열었습니다."); }
        for (String[] x : ALIAS) if (w.equals(x[0]) && launch(x[1])) return ok(label(a, x[1]) + " 앱을 열었습니다.");
        PackageManager m = a.getPackageManager(); ResolveInfo best = null; int score = 0; List<String> near = new ArrayList<>();
        for (ResolveInfo r : m.queryIntentActivities(new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER), 0)) { String l = norm(r.loadLabel(m).toString()); if (l.isEmpty() || r.activityInfo.packageName.equals(a.getPackageName())) continue; int s = l.equals(w) ? 1000 : l.startsWith(w) || w.startsWith(l) && l.length() > 1 ? 500 - Math.abs(l.length() - w.length()) : l.contains(w) ? 300 - l.length() : 0; if (s > 0) near.add(r.loadLabel(m).toString()); if (s > score) { score = s; best = r; } }
        if (best == null) return err("'" + want + "' 앱을 폰에서 찾지 못했습니다."); start(new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER).setClassName(best.activityInfo.packageName, best.activityInfo.name).addFlags(Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED));
        return ok(best.loadLabel(m) + " 앱을 열었습니다." + (score < 1000 && near.size() > 1 ? " 비슷한 앱: " + String.join(", ", near) : ""));
    }
    private JSONObject web(String where, String q) {
        String e = Uri.encode(q); if (where.equals("youtube")) { if (q.isEmpty() ? launch("com.google.android.youtube") : tryStart(new Intent(Intent.ACTION_SEARCH).setPackage("com.google.android.youtube").putExtra("query", q))) return ok("유튜브에서 열었습니다."); start(new Intent(Intent.ACTION_VIEW, Uri.parse("https://www.youtube.com/results?search_query=" + e))); return ok("유튜브에서 열었습니다."); }
        Uri u = Uri.parse(where.equals("naver") ? "https://m.search.naver.com/search.naver?query=" + e : where.equals("images") ? "https://www.google.com/search?udm=2&q=" + e : where.equals("news") ? "https://www.google.com/search?tbm=nws&q=" + e : "https://www.google.com/search?q=" + e);
        if (!tryStart(new Intent(Intent.ACTION_VIEW, u).setPackage("com.android.chrome"))) start(new Intent(Intent.ACTION_VIEW, u)); return ok("크롬에서 검색 결과를 열었습니다.");
    }
    private boolean has(String p) { return a.getPackageManager().getLaunchIntentForPackage(p) != null; }
    private void drive(String to, Done cb) {
        if (to.isEmpty()) { cb.go(err("어디로 갈지 없습니다.")); return; }
        new Thread(() -> { Address x = null; try { List<Address> l = new Geocoder(a, Locale.KOREA).getFromLocationName(to, 1); if (l != null && !l.isEmpty()) x = l.get(0); } catch (Exception ignored) { } final Address f = x;
            h.post(() -> { String e = Uri.encode(to); try {
                if (f != null && has("com.nhn.android.nmap")) { start(new Intent(Intent.ACTION_VIEW, Uri.parse("nmap://route/car?dlat=" + f.getLatitude() + "&dlng=" + f.getLongitude() + "&dname=" + e + "&appname=" + a.getPackageName())).setPackage("com.nhn.android.nmap")); cb.go(ok("네이버지도에 길을 띄웠습니다. 찾은 주소: " + f.getAddressLine(0))); }
                else if (f != null && has("net.daum.android.map")) { start(new Intent(Intent.ACTION_VIEW, Uri.parse("kakaomap://route?ep=" + f.getLatitude() + "," + f.getLongitude() + "&by=CAR")).setPackage("net.daum.android.map")); cb.go(ok("카카오맵에 길을 띄웠습니다. 찾은 주소: " + f.getAddressLine(0))); }
                else { start(new Intent(Intent.ACTION_VIEW, Uri.parse("geo:0,0?q=" + e))); cb.go(ok("지도에서 장소를 찾았습니다. 길 안내는 지도에서 눌러야 합니다.")); }
            } catch (RuntimeException z) { cb.go(err("지도를 열지 못했습니다.")); } }); }).start();
    }

    // ── 사람: 전화 화면 · 문자 초안 ──
    private void person(String kind, JSONObject in, Done cb) {
        String to = in.optString("to").trim(), d = to.replaceAll("[\\s()-]", ""); if (d.matches("\\+?\\d{3,15}")) { cb.go(reach(kind, d, d, in.optString("text"))); return; } if (to.isEmpty()) { cb.go(err("누구에게 할지 없습니다.")); return; }
        need(android.Manifest.permission.READ_CONTACTS, "연락처", cb, () -> {
            LinkedHashMap<String, String> hit = new LinkedHashMap<>(); boolean exact = false; String w = norm(to);
            try (Cursor c = a.getContentResolver().query(ContactsContract.CommonDataKinds.Phone.CONTENT_URI, new String[]{"display_name", "data1"}, null, null, "display_name")) { while (c != null && c.moveToNext()) { String n = c.getString(0), p = c.getString(1); if (n == null || p == null) continue; String k = norm(n); boolean e = k.equals(w); if (!e && !k.contains(w)) continue; if (e && !exact) { hit.clear(); exact = true; } if (exact && !e) continue; if (hit.size() < 8) hit.put(p.replaceAll("[\\s()-]", ""), n); } }
            if (hit.isEmpty()) cb.go(err("연락처에서 '" + to + "'을 찾지 못했습니다.")); else if (hit.size() > 1) { JSONArray l = new JSONArray(); for (Map.Entry<String, String> e : hit.entrySet()) l.put(e.getValue() + " " + e.getKey()); try { cb.go(new JSONObject().put("error", "여러 명입니다. 누구인지 되물으세요.").put("candidates", l)); } catch (JSONException e) { cb.go(err("여러 명입니다.")); } }
            else { Map.Entry<String, String> e = hit.entrySet().iterator().next(); cb.go(reach(kind, e.getKey(), e.getValue(), in.optString("text"))); }
        });
    }
    private JSONObject reach(String kind, String no, String name, String text) {
        if (kind.equals("call")) { start(new Intent(Intent.ACTION_DIAL, Uri.fromParts("tel", no, null))); return ok(name + " 번호를 전화 화면에 띄웠습니다. 통화 단추는 사용자가 누릅니다."); }
        start(new Intent(Intent.ACTION_SENDTO, Uri.fromParts("smsto", no, null)).putExtra("sms_body", text)); return ok(name + "에게 보낼 문자를 적어 두었습니다. 보내기는 사용자가 누릅니다.");
    }

    // ── 시계 · 기기 ──
    private JSONObject clock(String kind, JSONObject in) {
        String l = in.optString("label"); if (kind.equals("timer")) { int s = in.optInt("seconds"); if (s < 1 || s > 86400) return err("타이머는 1초에서 24시간까지입니다."); start(new Intent(AlarmClock.ACTION_SET_TIMER).putExtra(AlarmClock.EXTRA_LENGTH, s).putExtra(AlarmClock.EXTRA_MESSAGE, l).putExtra(AlarmClock.EXTRA_SKIP_UI, true)); return ok(s + "초 타이머를 시작했습니다."); }
        int hr = in.optInt("hour", -1), mi = in.optInt("minute", 0); if (hr < 0 || hr > 23 || mi < 0 || mi > 59) return err("시각이 맞지 않습니다."); Intent i = new Intent(AlarmClock.ACTION_SET_ALARM).putExtra(AlarmClock.EXTRA_HOUR, hr).putExtra(AlarmClock.EXTRA_MINUTES, mi).putExtra(AlarmClock.EXTRA_MESSAGE, l).putExtra(AlarmClock.EXTRA_SKIP_UI, true);
        JSONArray d = in.optJSONArray("weekdays"); if (d != null && d.length() > 0) { ArrayList<Integer> x = new ArrayList<>(); for (int k = 0; k < d.length(); k++) { int p = "일월화수목금토".indexOf(d.optString(k, "?").substring(0, 1)); if (p >= 0) x.add(p + 1); } if (!x.isEmpty()) i.putExtra(AlarmClock.EXTRA_DAYS, x); } start(i); return ok(String.format(Locale.KOREA, "%02d:%02d 알람을 맞췄습니다.", hr, mi));
    }
    private void media(int k) { AudioManager m = a.getSystemService(AudioManager.class); m.dispatchMediaKeyEvent(new KeyEvent(KeyEvent.ACTION_DOWN, k)); m.dispatchMediaKeyEvent(new KeyEvent(KeyEvent.ACTION_UP, k)); }
    private JSONObject device(String act, int v) throws CameraAccessException {
        AudioManager m = a.getSystemService(AudioManager.class); int S = AudioManager.STREAM_MUSIC, max = m.getStreamMaxVolume(S);
        switch (act) {
            case "torch_on": case "torch_off": { CameraManager c = a.getSystemService(CameraManager.class); for (String id : c.getCameraIdList()) { CameraCharacteristics x = c.getCameraCharacteristics(id); if (Boolean.TRUE.equals(x.get(CameraCharacteristics.FLASH_INFO_AVAILABLE))) { c.setTorchMode(id, act.endsWith("on")); return ok(act.endsWith("on") ? "손전등을 켰습니다." : "손전등을 껐습니다."); } } return err("손전등이 없는 기기입니다."); }
            case "volume_set": if (v < 0 || v > 100) return err("음량은 0에서 100 사이입니다."); m.setStreamVolume(S, Math.round(v / 100f * max), AudioManager.FLAG_SHOW_UI); return ok("음량을 " + v + "퍼센트로 맞췄습니다.");
            case "volume_up": case "volume_down": m.setStreamVolume(S, Math.max(0, Math.min(max, m.getStreamVolume(S) + (act.endsWith("up") ? 1 : -1) * Math.max(1, max / 6))), AudioManager.FLAG_SHOW_UI); return ok("지금 음량 " + Math.round(m.getStreamVolume(S) * 100f / max) + "퍼센트입니다.");
            case "media_play_pause": media(KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE); return ok("재생 단추를 눌렀습니다."); case "media_next": media(KeyEvent.KEYCODE_MEDIA_NEXT); return ok("다음으로 넘겼습니다."); case "media_previous": media(KeyEvent.KEYCODE_MEDIA_PREVIOUS); return ok("앞으로 돌아갔습니다.");
            case "brightness": if (v < 0 || v > 100) return err("밝기는 0에서 100 사이입니다."); if (!Settings.System.canWrite(a)) { if (a.front) start(new Intent(Settings.ACTION_MANAGE_WRITE_SETTINGS, Uri.parse("package:" + a.getPackageName()))); return err("시스템 설정 바꾸기 허용이 필요합니다. 띄운 화면에서 켜 달라고 하세요."); } Settings.System.putInt(a.getContentResolver(), Settings.System.SCREEN_BRIGHTNESS_MODE, 0); Settings.System.putInt(a.getContentResolver(), Settings.System.SCREEN_BRIGHTNESS, Math.max(4, Math.round(v * 2.55f))); return ok("밝기를 " + v + "퍼센트로 맞췄습니다.");
            case "quiet_on": case "quiet_off": { NotificationManager n = a.getSystemService(NotificationManager.class); if (!n.isNotificationPolicyAccessGranted()) { if (a.front) start(new Intent(Settings.ACTION_NOTIFICATION_POLICY_ACCESS_SETTINGS)); return err("방해 금지 허용이 필요합니다. 띄운 화면에서 MAP 을 켜 달라고 하세요."); } n.setInterruptionFilter(act.endsWith("on") ? NotificationManager.INTERRUPTION_FILTER_PRIORITY : NotificationManager.INTERRUPTION_FILTER_ALL); return ok(act.endsWith("on") ? "방해 금지를 켰습니다." : "후드가 켠 방해 금지를 껐습니다."); }
            case "wifi": start(new Intent(Settings.Panel.ACTION_INTERNET_CONNECTIVITY)); return ok("인터넷 설정판을 띄웠습니다. 켜고 끄는 것은 사용자가 누릅니다.");
            case "bluetooth": start(new Intent(Settings.ACTION_BLUETOOTH_SETTINGS)); return ok("블루투스 설정을 띄웠습니다. 켜고 끄는 것은 사용자가 누릅니다.");
            default: return err("할 수 없는 동작입니다.");
        }
    }
    private JSONObject status() throws JSONException {
        BatteryManager b = a.getSystemService(BatteryManager.class); AlarmManager.AlarmClockInfo n = a.getSystemService(AlarmManager.class).getNextAlarmClock(); AudioManager m = a.getSystemService(AudioManager.class);
        return new JSONObject().put("battery_percent", b.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY)).put("charging", b.isCharging()).put("volume_percent", m.getStreamVolume(AudioManager.STREAM_MUSIC) * 100 / Math.max(1, m.getStreamMaxVolume(AudioManager.STREAM_MUSIC))).put("next_alarm", n == null ? "없음" : new SimpleDateFormat("M월 d일 HH:mm", Locale.KOREA).format(new Date(n.getTriggerTime()))).put("notification_access", Notes.me != null).put("screen_access", Screen.me != null);
    }

    // ── 일정 ──
    private JSONObject events(int days) {
        days = Math.max(1, Math.min(31, days)); Calendar c = Calendar.getInstance(); long from = c.getTimeInMillis(); c.set(Calendar.HOUR_OF_DAY, 0); c.set(Calendar.MINUTE, 0); c.set(Calendar.SECOND, 0); c.add(Calendar.DATE, days); Uri.Builder u = CalendarContract.Instances.CONTENT_URI.buildUpon(); ContentUris.appendId(u, from); ContentUris.appendId(u, c.getTimeInMillis()); JSONArray o = new JSONArray(); SimpleDateFormat f = new SimpleDateFormat("M월 d일(E) HH:mm", Locale.KOREA), g = new SimpleDateFormat("M월 d일(E)", Locale.KOREA); g.setTimeZone(TimeZone.getTimeZone("UTC"));
        try (Cursor q = a.getContentResolver().query(u.build(), new String[]{"title", "begin", "allDay", "eventLocation"}, "visible=1", null, "begin ASC")) { while (q != null && q.moveToNext() && o.length() < 40) { boolean all = q.getInt(2) == 1; String p = q.getString(3); o.put((all ? g.format(new Date(q.getLong(1))) + " 하루 종일" : f.format(new Date(q.getLong(1)))) + " " + q.getString(0) + (p == null || p.isEmpty() ? "" : " (" + p + ")")); } }
        return ok(o.length() == 0 ? "그 기간에 일정이 없습니다." : o);
    }
    private JSONObject event(JSONObject in) throws Exception {
        SimpleDateFormat f = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm", Locale.KOREA); f.setLenient(false); long s = f.parse(in.optString("start")).getTime(), e = in.optString("end").isEmpty() ? s + 3600000 : f.parse(in.optString("end")).getTime();
        start(new Intent(Intent.ACTION_INSERT, CalendarContract.Events.CONTENT_URI).putExtra(CalendarContract.EXTRA_EVENT_BEGIN_TIME, s).putExtra(CalendarContract.EXTRA_EVENT_END_TIME, Math.max(s, e)).putExtra("title", in.optString("title")).putExtra("eventLocation", in.optString("place"))); return ok("일정 화면에 적어 두었습니다. 저장은 사용자가 누릅니다.");
    }
}
