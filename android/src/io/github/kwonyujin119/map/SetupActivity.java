package io.github.kwonyujin119.map;

import android.app.*;
import android.content.Intent;
import android.net.Uri;
import android.os.*;
import android.provider.Settings;
import android.view.*;
import android.widget.*;

/** 화면이 꺼져 있어도 불러 띄우는 데 필요한 허용을 차례로 켜고, 직접 불러 시험해 본다. */
public class SetupActivity extends Activity {
    static volatile boolean testing;
    private LinearLayout box;
    private TextView state;
    private final Handler h = new Handler(Looper.getMainLooper());
    private int hits; private long seen;

    @Override protected void onCreate(Bundle b) { super.onCreate(b); EarService.pref(this).edit().putBoolean("setup", true).apply(); ScrollView s = new ScrollView(this); s.setFitsSystemWindows(true); s.setBackgroundColor(0xFF03040A); box = new LinearLayout(this); box.setOrientation(LinearLayout.VERTICAL); int p = dp(22); box.setPadding(p, p, p, p); s.addView(box); setContentView(s); }
    private int dp(float v) { return Math.round(v * getResources().getDisplayMetrics().density); }
    private TextView text(String t, float sp, int c) { TextView v = new TextView(this); v.setText(t); v.setTextSize(sp); v.setTextColor(c); v.setPadding(0, dp(6), 0, dp(6)); box.addView(v); return v; }
    private void row(String t, boolean ok, Runnable r) { Button v = new Button(this); v.setAllCaps(false); v.setText((ok ? "✓  " : "켜기  ·  ") + t); v.setTextSize(16); v.setEnabled(!ok); v.setMinHeight(dp(54)); v.setOnClickListener(x -> r.run()); box.addView(v, new LinearLayout.LayoutParams(-1, -2)); }
    private void open(String action) { try { startActivity(new Intent(action, Uri.parse("package:" + getPackageName()))); } catch (RuntimeException e) { startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName()))); } }
    private void go(String action) { try { startActivity(new Intent(action)); } catch (RuntimeException ignored) { } }
    private void draw() {
        box.removeAllViews(); text("후드 부르기 설정", 24, 0xFFFFFFFF); text("아래를 모두 켜야 화면이 꺼져 있어도 ‘후드’로 MAP 이 열립니다.", 15, 0xFFB9C2E0);
        row("마이크", EarService.mic(this), () -> { if (shouldShowRequestPermissionRationale(android.Manifest.permission.RECORD_AUDIO)) requestPermissions(new String[]{android.Manifest.permission.RECORD_AUDIO}, 1); else open(Settings.ACTION_APPLICATION_DETAILS_SETTINGS); });
        row("다른 앱 위에 표시", Settings.canDrawOverlays(this), () -> open(Settings.ACTION_MANAGE_OVERLAY_PERMISSION));
        if (Build.VERSION.SDK_INT >= 34) row("잠금 화면에 띄우기", getSystemService(NotificationManager.class).canUseFullScreenIntent(), () -> open(Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT));
        row("배터리 제한 없음", getSystemService(PowerManager.class).isIgnoringBatteryOptimizations(getPackageName()), () -> open(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS));
        text("폰 대신 움직이기 (필요한 것만)", 18, 0xFFFFFFFF); text("앱 열기 · 검색 · 알람 · 전화 화면은 켤 것이 없습니다. 알림 읽기를 켜면, 알림을 물어볼 때 떠 있는 알림 글(최대 20개, 다른 사람이 보낸 글 포함)이 클로드로 보내집니다. 은행 · 결제 · 인증 앱의 알림은 빼고 인증번호는 가립니다. 화면 조작은 시험 기능이라 없어도 됩니다.", 15, 0xFFB9C2E0);
        row("알림 읽기", Notes.me != null, () -> go(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS)); row("화면 조작 (시험)", Screen.me != null, () -> go(Settings.ACTION_ACCESSIBILITY_SETTINGS));
        if (Notes.me == null || Screen.me == null) { text("회색으로 막혀 있으면: 먼저 한 번 눌러 막힌 것을 본 뒤, 아래 앱 정보에서 오른쪽 위 점 세 개 → ‘제한된 설정 허용’을 누르고 다시 켜세요.", 14, 0xFFB9C2E0); row("앱 정보 열기", false, () -> open(Settings.ACTION_APPLICATION_DETAILS_SETTINGS)); }
        Switch on = new Switch(this); on.setText("항상 기다리기"); on.setTextSize(17); on.setTextColor(0xFFFFFFFF); on.setPadding(0, dp(18), 0, dp(10)); on.setChecked(EarService.pref(this).getBoolean(EarService.ON, true)); on.setOnCheckedChangeListener((v, c) -> { EarService.pref(this).edit().putBoolean(EarService.ON, c).putBoolean("muted", false).apply(); if (c) EarService.start(this); else stopService(new Intent(this, EarService.class)); }); box.addView(on);
        text("예민함 (오른쪽일수록 잘 듣지만 엉뚱한 말에도 켜집니다)", 15, 0xFFB9C2E0); SeekBar bar = new SeekBar(this); bar.setMax(4); bar.setProgress(EarService.pref(this).getInt(EarService.SENSE, 2)); bar.setPadding(dp(16), dp(14), dp(16), dp(14)); bar.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() { public void onProgressChanged(SeekBar s, int v, boolean u) { EarService.pref(SetupActivity.this).edit().putInt(EarService.SENSE, v).apply(); } public void onStartTrackingTouch(SeekBar s) { } public void onStopTrackingTouch(SeekBar s) { } }); box.addView(bar);
        text("지금 ‘후드’라고 불러 보세요", 18, 0xFFFFFFFF); state = text("", 17, 0xFFFF9A52); Button ok = new Button(this); ok.setAllCaps(false); ok.setText("마치고 MAP 열기"); ok.setTextSize(17); ok.setOnClickListener(v -> { startActivity(new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_REORDER_TO_FRONT)); finish(); }); box.addView(ok, new LinearLayout.LayoutParams(-1, dp(60)));
    }
    @Override public void onRequestPermissionsResult(int c, String[] p, int[] r) { draw(); EarService.start(this); }
    @Override protected void onResume() { super.onResume(); testing = true; EarService.paused = false; EarService.start(this); draw(); h.post(poll); }
    @Override protected void onPause() { testing = false; h.removeCallbacks(poll); super.onPause(); }
    private final Runnable poll = new Runnable() { @Override public void run() { if (EarService.heardAt != seen) { seen = EarService.heardAt; if (seen > 0) hits++; } float m = EarService.best; EarService.best *= .9f; if (state != null) state.setText(!EarService.running ? "기다리기가 꺼져 있습니다" : hits + "번 알아들음  ·  지금 " + Math.round(m * 100) + "점 / 기준 " + Math.round(EarService.threshold(SetupActivity.this) * 100) + "점"); h.postDelayed(this, 200); } };
}
