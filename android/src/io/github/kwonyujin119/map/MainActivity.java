package io.github.kwonyujin119.map;

import android.app.*;
import android.content.*;
import android.os.*;
import android.speech.*;
import android.view.*;
import android.webkit.*;
import java.util.*;
import org.json.*;

/** MAP 화면(웹)과 안드로이드 음성 인식을 잇는다. */
public class MainActivity extends Activity {
    static final String HOME = "https://kwonyujin119.github.io/map/";
    private WebView web;
    private SpeechRecognizer sr;
    private int turn;                       // 지금 듣기 번호. 지난 듣기의 응답은 버린다
    private volatile boolean pending;
    private long rung = -9000;
    private static long crash = -60000;
    private boolean loaded, broken; static volatile boolean shown; boolean front, started, over;      // over = 다른 앱을 보던 중에 불려 왔다
    private final String token = UUID.randomUUID().toString(); private final Hands hands = new Hands(this); private boolean working; private final Handler late = new Handler(Looper.getMainLooper());

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b); wake(getIntent());
        web = new WebView(this); web.setBackgroundColor(0xFF03040A); web.setFitsSystemWindows(true); setContentView(web);
        web.setOnApplyWindowInsetsListener((v, in) -> { if (Build.VERSION.SDK_INT >= 30) { android.graphics.Insets s = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.ime() | WindowInsets.Type.displayCutout()); ((View) v).setPadding(0, 0, 0, 0); ViewGroup.MarginLayoutParams p = (ViewGroup.MarginLayoutParams) v.getLayoutParams(); p.setMargins(s.left, s.top, s.right, s.bottom); v.setLayoutParams(p); return WindowInsets.CONSUMED; } return v.onApplyWindowInsets(in); });
        WebSettings s = web.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setAllowFileAccess(false); s.setAllowContentAccess(false);
        web.addJavascriptInterface(new Bridge(), "MapNative");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {      // MAP 밖의 주소는 원래 브라우저로 연다
                if (!r.isForMainFrame() || r.getUrl().toString().startsWith(HOME)) return false;
                if ("https".equals(r.getUrl().getScheme()) || "http".equals(r.getUrl().getScheme())) try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (ActivityNotFoundException ignored) { }
                return true; }
            @Override public void onPageFinished(WebView v, String u) { if (u != null && u.startsWith(HOME)) { loaded = !broken; ring(); } }
            @Override public void onPageStarted(WebView v, String u, android.graphics.Bitmap b) { if (u != null && u.startsWith(HOME)) broken = false; }
            @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) { if (r.isForMainFrame()) offline(); }
            @Override public void onReceivedSslError(WebView v, SslErrorHandler h, android.net.http.SslError e) { h.cancel(); if (e.getUrl() != null && e.getUrl().startsWith(HOME)) offline(); }
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { long n = SystemClock.elapsedRealtime(); boolean again = n - crash > 30000; crash = n; if (again) recreate(); else finish(); return true; }      // 웹 엔진이 죽으면 한 번만 다시 연다(되풀이되면 닫는다)
        });
        web.setWebChromeClient(new WebChromeClient()); web.setDownloadListener((u, ua, cd, mt, n) -> { try { startActivity(new Intent(Intent.ACTION_VIEW, android.net.Uri.parse(u))); } catch (ActivityNotFoundException ignored) { } }); web.loadUrl(HOME + "#home");
        ArrayList<String> ask = new ArrayList<>(); if (!EarService.mic(this)) ask.add(android.Manifest.permission.RECORD_AUDIO); if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != 0) ask.add("android.permission.POST_NOTIFICATIONS");
        if (!ask.isEmpty()) requestPermissions(ask.toArray(new String[0]), 1); else first();
    }
    @Override public void onRequestPermissionsResult(int c, String[] p, int[] r) { if (c == 7) { hands.permission(r.length > 0 && r[0] == 0); return; } EarService.start(this); first(); }
    private void first() { if (EarService.mic(this) && !EarService.pref(this).getBoolean("setup", false)) startActivity(new Intent(this, SetupActivity.class)); }

    /** "후드"로 불려 왔을 때만 잠금 화면 위에 띄운다. 화면을 떠나면 다시 잠금 뒤로 돌아간다. */
    private void wake(Intent i) {
        if (i == null || !"hood".equals(i.getAction())) return; i.setAction(null); over = i.getBooleanExtra("over", false); long n = SystemClock.elapsedRealtime(); if (n - rung > 4000) pending = true; rung = n;      // 화면 띄우기와 알림이 함께 들어와도 한 번만 대답한다
         setShowWhenLocked(true); setTurnScreenOn(true);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); new Handler(Looper.getMainLooper()).postDelayed(() -> getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON), 60000);
        getSystemService(NotificationManager.class).cancel(2);
    }
    @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); wake(i); if (front) ring(); }
    private void ring() { if (broken && front && pending) { broken = false; web.loadUrl(HOME + "#home"); return; } if (loaded && pending && front) js("window.dispatchEvent(new Event('hoodring'))"); }
    @Override protected void onStart() { super.onStart(); started = shown = true; web.onResume(); }
    @Override protected void onResume() { super.onResume(); front = true; web.onResume(); EarService.start(this); web.postDelayed(this::ring, 250); web.postDelayed(() -> getSystemService(NotificationManager.class).cancel(2), 1500); }
    @Override protected void onPause() { front = false; super.onPause(); }
    @Override protected void onStop() { started = shown = over = false; stopHear(); EarService.paused = false; setShowWhenLocked(false); setTurnScreenOn(false); if (!working) web.onPause(); super.onStop(); }
    @Override protected void onDestroy() { busy(false); if (sr != null) sr.destroy(); sr = null; EarService.paused = false; web.destroy(); super.onDestroy(); }
    @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else moveTaskToBack(true); }
    /** 인터넷이 안 되면 빈 화면 대신 알려 주고, 누르거나 다시 부르면 새로 연다. */
    private void offline() { broken = true; loaded = false; web.loadDataWithBaseURL(null, "<meta name=viewport content='width=device-width'><body onclick='MapNative.reload()' style='margin:0;height:100vh;display:grid;place-content:center;text-align:center;background:#03040a;color:#fff;font:700 20px/1.7 sans-serif'>인터넷 연결을 확인해 주세요<br><span style='color:#ff9a52'>누르면 다시 엽니다</span>", "text/html", "utf-8", null); }
    private void js(String c) { if (web != null) web.evaluateJavascript(c, null); }

    /** 후드가 여러 단계 일을 하는 동안에는 다른 앱이 앞에 있어도 웹 화면을 멈추지 않는다(길어도 2분). */
    private final Runnable tooLong = () -> { js("window.__mapStop&&__mapStop()"); busy(false); };
    private void busy(boolean on) { working = on; late.removeCallbacks(tooLong); if (on) late.postDelayed(tooLong, 120000); else { if (Screen.me != null) Screen.me.end(); if (!started && web != null) web.onPause(); } }
    private void work(String key, int id, String name, String args) {
        String u = web.getUrl(); if (!token.equals(key) || u == null || !u.startsWith(HOME)) return;
        boolean[] once = {false}; Hands.Done cb = r -> runOnUiThread(() -> { if (once[0] || web == null) return; once[0] = true; js("window.__mapDid&&__mapDid(" + id + "," + JSONObject.quote(r.toString()) + ")"); });
        if (Screen.me != null) Screen.me.onStopPressed(() -> js("window.__mapStop&&__mapStop()")); JSONObject in; try { in = new JSONObject(args); } catch (JSONException e) { cb.go(Screen.err("형식이 맞지 않습니다.")); return; } hands.run(name, in, cb);
    }

    private void send(int id, String type, Object v) { if (id != turn) return; js("window.__mapSR&&__mapSR(" + id + "," + JSONObject.quote(type) + "," + (v == null ? "null" : v.toString()) + ")"); }
    private void stopHear() { turn++; if (sr != null) sr.cancel(); }
    private void hear(int id) {
        if (!front) { turn = id; web.postDelayed(() -> send(id, "end", null), 900); return; } if (!SpeechRecognizer.isRecognitionAvailable(this)) { turn = id; send(id, "error", JSONObject.quote("service-not-allowed")); return; }
        if (sr != null) { sr.cancel(); sr.destroy(); } turn = id; EarService.pref(this).edit().putBoolean("muted", false).apply(); EarService.paused = true; sr = SpeechRecognizer.createSpeechRecognizer(this);
        sr.setRecognitionListener(new RecognitionListener() {
            @Override public void onReadyForSpeech(Bundle b) { send(id, "audio", null); }
            @Override public void onBeginningOfSpeech() { send(id, "speech", null); }
            @Override public void onRmsChanged(float v) { }
            @Override public void onBufferReceived(byte[] b) { }
            @Override public void onEndOfSpeech() { }
            @Override public void onEvent(int t, Bundle b) { }
            private void text(Bundle b, boolean last) { ArrayList<String> l = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION); if (l != null && !l.isEmpty() && !l.get(0).isEmpty()) send(id, last ? "final" : "part", new JSONArray(l)); }
            @Override public void onPartialResults(Bundle b) { text(b, false); }
            @Override public void onResults(Bundle b) { text(b, true); send(id, "end", null); }
            @Override public void onError(int e) { String m = e == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS ? "not-allowed" : e == SpeechRecognizer.ERROR_NETWORK || e == SpeechRecognizer.ERROR_NETWORK_TIMEOUT || e == SpeechRecognizer.ERROR_SERVER ? "network" : e == 12 || e == 13 ? "language-not-supported" : "no-speech"; send(id, "error", JSONObject.quote(m)); send(id, "end", null); }
        });
        sr.startListening(new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM).putExtra(RecognizerIntent.EXTRA_LANGUAGE, "ko-KR").putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true).putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 4));
    }

    /** 웹 화면이 부를 수 있는 것. MAP 주소 말고는 이 창에서 열리지 않는다. */
    final class Bridge {
        @JavascriptInterface public void hear(int id) { runOnUiThread(() -> MainActivity.this.hear(id)); }
        @JavascriptInterface public void stop() { runOnUiThread(MainActivity.this::stopHear); }
        @JavascriptInterface public void idle() { runOnUiThread(() -> { stopHear(); EarService.paused = false; EarService.start(MainActivity.this); }); }      // 후드가 꺼지면 다시 "후드"를 기다린다
        @JavascriptInterface public void mute() { EarService.pref(MainActivity.this).edit().putBoolean("muted", true).apply(); stopService(new Intent(MainActivity.this, EarService.class)); }      // "마이크 꺼"
        @JavascriptInterface public boolean called() { boolean p = pending; pending = false; return p; }
        @JavascriptInterface public void reload() { runOnUiThread(() -> web.loadUrl(HOME + "#home")); }
        /** 열쇠는 맨 바깥 MAP 화면에만 건넨다. 안에 든 다른 창은 열쇠가 없어 폰에 일을 시키지 못한다. */
        @JavascriptInterface public void hello() { runOnUiThread(() -> { String u = web.getUrl(); if (u != null && u.startsWith(HOME)) js("window.__mapKey&&__mapKey('" + token + "')"); }); }
        @JavascriptInterface public void run(String key, int id, String name, String args) { runOnUiThread(() -> work(key, id, name, args)); }
        @JavascriptInterface public void busy(String key, boolean on) { runOnUiThread(() -> { if (token.equals(key)) MainActivity.this.busy(on); }); }
        /** 다른 앱을 보다가 불렀고 그 자리에서 끝나는 일(음량 · 타이머 등)이었으면 보던 앱으로 돌려보낸다. */
        @JavascriptInterface public void leave(String key) { runOnUiThread(() -> { if (token.equals(key) && over && front) moveTaskToBack(true); }); }
        @JavascriptInterface public boolean locked() { return getSystemService(KeyguardManager.class).isDeviceLocked(); }
        @JavascriptInterface public int version() { return 2; }
        @JavascriptInterface public void setup() { runOnUiThread(() -> startActivity(new Intent(MainActivity.this, SetupActivity.class))); }
    }
}
