package io.github.kwonyujin119.map;

import android.app.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.content.pm.ServiceInfo;
import android.media.*;
import android.os.*;
import android.provider.Settings;

/** 화면이 꺼져 있어도 "후드"를 기다린다. 소리는 기기 안에서만 계산하고 저장 · 전송하지 않는다. */
public class EarService extends Service {
    static final String ON = "ear_on", SENSE = "ear_sense";
    static volatile boolean running, paused;
    static volatile float level, best;
    static volatile long heardAt;
    private Thread th;
    private PowerManager.WakeLock lock;

    static SharedPreferences pref(Context c) { return c.getSharedPreferences("map", MODE_PRIVATE); }
    static boolean mic(Context c) { return c.checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED; }
    /** 화면이 보일 때만 부른다(안드로이드 14부터 마이크 서비스는 보이는 화면에서만 시작할 수 있다). */
    static void start(Context c) { if (running || !mic(c) || !pref(c).getBoolean(ON, true) || pref(c).getBoolean("muted", false)) return; try { c.startForegroundService(new Intent(c, EarService.class)); } catch (RuntimeException ignored) { } }

    @Override public IBinder onBind(Intent i) { return null; }
    @Override public int onStartCommand(Intent i, int f, int id) {
        if (i != null && "off".equals(i.getAction())) { pref(this).edit().putBoolean(ON, false).apply(); stopForeground(STOP_FOREGROUND_REMOVE); stopSelf(); return START_NOT_STICKY; }
        channels(this);
        PendingIntent open = PendingIntent.getActivity(this, 1, new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE), set = PendingIntent.getActivity(this, 2, new Intent(this, SetupActivity.class), PendingIntent.FLAG_IMMUTABLE), off = PendingIntent.getService(this, 3, new Intent(this, EarService.class).setAction("off"), PendingIntent.FLAG_IMMUTABLE);
        Notification n = new Notification.Builder(this, "ear").setSmallIcon(R.drawable.ic_ear).setContentTitle("후드가 기다리는 중").setContentText("‘후드’라고 부르면 MAP 이 열립니다").setContentIntent(open).setOngoing(true)
            .addAction(new Notification.Action.Builder(null, "설정", set).build()).addAction(new Notification.Action.Builder(null, "끄기", off).build()).build();
        try { if (Build.VERSION.SDK_INT >= 30) startForeground(1, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE); else startForeground(1, n); }
        catch (RuntimeException e) { stopSelf(); return START_NOT_STICKY; }
        if (th == null) { running = true; lock = getSystemService(PowerManager.class).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "map:ear"); lock.acquire(); th = new Thread(this::loop, "ear"); th.start(); }
        return START_NOT_STICKY;
    }
    static void channels(Context c) {
        NotificationManager m = c.getSystemService(NotificationManager.class);
        m.createNotificationChannel(new NotificationChannel("ear", "후드 대기", NotificationManager.IMPORTANCE_LOW));
        NotificationChannel k = new NotificationChannel("call", "후드 호출", NotificationManager.IMPORTANCE_HIGH); k.setSound(null, null); k.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC); m.createNotificationChannel(k);
    }
    @Override public void onDestroy() { running = false; Thread t = th; th = null; if (t != null) t.interrupt(); if (lock != null && lock.isHeld()) lock.release(); super.onDestroy(); }

    private void loop() {
        android.os.Process.setThreadPriority(android.os.Process.THREAD_PRIORITY_AUDIO);
        HoodEar ear; try { ear = new HoodEar(getAssets().open("hood.bin")); } catch (java.io.IOException e) { stopSelf(); return; }
        AudioRecord rec = null; short[] buf = new short[HoodEar.HOP]; int run = 0, warm = 0; long quiet = 0;
        while (running && th == Thread.currentThread()) {
            if (paused) { if (rec != null) { free(rec); rec = null; } level = 0; nap(120); continue; }
            if (rec == null) {
                try { rec = new AudioRecord.Builder().setAudioSource(MediaRecorder.AudioSource.VOICE_RECOGNITION).setAudioFormat(new AudioFormat.Builder().setSampleRate(HoodEar.RATE).setEncoding(AudioFormat.ENCODING_PCM_16BIT).setChannelMask(AudioFormat.CHANNEL_IN_MONO).build()).setBufferSizeInBytes(HoodEar.HOP * 16).build(); rec.startRecording(); }
                catch (RuntimeException e) { free(rec); rec = null; nap(2000); continue; }
                warm = HoodEar.WIN / HoodEar.HOP + 1; run = 0;
            }
            int got = 0; while (got < buf.length) { int r = rec.read(buf, got, buf.length - got); if (r <= 0) break; got += r; }
            if (got < buf.length) { free(rec); rec = null; nap(500); continue; }
            float s = ear.push(buf); if (warm > 0) { warm--; continue; }
            level = s; if (s > best) best = s;
            // 세 번 이어서(0.24초) 기준을 넘어야 부른 것으로 본다. 기준은 설정의 예민함에 따라 달라진다
            run = s > threshold(this) ? run + 1 : 0; long now = SystemClock.elapsedRealtime();
            if (run >= NEED && now > quiet) { run = 0; quiet = now + 3000; heardAt = now; if (!SetupActivity.testing) call(); }
        }
        free(rec);
    }
    static final int NEED = 3;
    static float threshold(Context c) { return new float[]{.88f, .7f, .6f, .5f, .4f}[Math.max(0, Math.min(4, pref(c).getInt(SENSE, 2)))]; }
    private static void free(AudioRecord r) { if (r == null) return; try { r.stop(); } catch (RuntimeException ignored) { } r.release(); }
    private static void nap(long ms) { try { Thread.sleep(ms); } catch (InterruptedException ignored) { } }

    /** 화면을 켜고 MAP 을 앞으로 가져온다. */
    private void call() {
        Intent go = new Intent(this, MainActivity.class).setAction("hood").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        boolean dark = !getSystemService(PowerManager.class).isInteractive() || getSystemService(KeyguardManager.class).isKeyguardLocked();
        go.putExtra("over", !dark && !MainActivity.shown); if (Settings.canDrawOverlays(this)) try { startActivity(go); if (!dark) return; } catch (RuntimeException ignored) { }
        PendingIntent p = PendingIntent.getActivity(this, 4, go, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        getSystemService(NotificationManager.class).notify(2, new Notification.Builder(this, "call").setSmallIcon(R.drawable.ic_ear).setContentTitle("후드").setContentText("부르셨습니까? 눌러서 열기").setCategory(Notification.CATEGORY_CALL).setContentIntent(p).setFullScreenIntent(p, true).setAutoCancel(true).setTimeoutAfter(15000).build());
    }
}
