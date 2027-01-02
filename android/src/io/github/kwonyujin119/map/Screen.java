package io.github.kwonyujin119.map;

import android.accessibilityservice.*;
import android.graphics.*;
import android.graphics.drawable.GradientDrawable;
import android.os.*;
import android.view.*;
import android.view.accessibility.*;
import android.widget.*;
import java.util.*;
import java.util.regex.Pattern;
import org.json.*;

/** 후드에게 시킨 일을 할 때만 화면을 읽고 대신 누른다. 지켜야 할 것(막는 앱 · 비밀번호 칸 · 손으로 확인)은 모두 여기서 강제한다. */
public class Screen extends AccessibilityService {
    static volatile Screen me;
    /** 이 앱들에서는 읽지도 누르지도 않는다. */
    private static final Pattern NO_APP = Pattern.compile("은행|뱅크|뱅킹|페이(?!스)|카드|증권|투자|보험|지갑|월렛|토스|인증|패스워드|비밀번호|공동인증|홈택스|정부24|설정|설치|bank|\\bpay\\b|wallet|authenticator|\\botp\\b|^pass$|play 스토어|play store|store$", Pattern.CASE_INSENSITIVE);
    private static final Pattern NO_PKG = Pattern.compile("bank|toss|\\.pay|pay\\.|spay|wallet|card|secur|stock|invest|authenticat|otp|settings|packageinstaller|permissioncontroller|com\\.android\\.vending|samsungapps|onestore|skstore|passwordmanager|1password|bitwarden|lastpass|samsung\\.android\\.samsungpass", Pattern.CASE_INSENSITIVE);
    /** 이름에 이 말이 있으면 손으로 확인해야 누른다. 이름이 없는 단추도 마찬가지다. */
    private static final Pattern ASK = Pattern.compile("보내|전송|발송|답장|결제|송금|이체|충전|구매|주문|구독|삭제|지우|지움|제거|비우|탈퇴|해지|통화|전화|설치|업데이트|허용|동의|확인|승인|수락|신청|제출|게시|등록|저장|올리|공유|예약|완료|로그아웃|로그인|초기화|차단|나가기|취소하기|send|submit|pay|buy|order|delete|remove|call|install|allow|agree|accept|confirm|\\bok\\b|post|share|log ?out|sign|subscribe", Pattern.CASE_INSENSITIVE);
    private final Handler h = new Handler(Looper.getMainLooper());
    private final List<AccessibilityNodeInfo> nodes = new ArrayList<>(); private final List<String> names = new ArrayList<>();
    private String seen = "", typed = ""; private View pill, card; private Runnable stop;
    interface Done { void go(JSONObject r); }

    @Override protected void onServiceConnected() { me = this; }
    @Override public boolean onUnbind(android.content.Intent i) { end(); me = null; return super.onUnbind(i); }
    @Override public void onAccessibilityEvent(AccessibilityEvent e) { }
    @Override public void onInterrupt() { }
    static JSONObject err(String m) { try { return new JSONObject().put("error", m); } catch (JSONException e) { return new JSONObject(); } }
    private String blocked(AccessibilityNodeInfo r) {
        if (r == null || r.getPackageName() == null) return "지금 화면을 읽을 수 없습니다."; String p = r.getPackageName().toString(), l = Hands.label(this, p);
        if (getSystemService(android.app.KeyguardManager.class).isKeyguardLocked()) return "폰이 잠겨 있습니다. 잠금을 풀어 달라고 하세요.";
        return NO_PKG.matcher(p).find() || NO_APP.matcher(l).find() ? l + " 앱에서는 안전을 위해 화면을 읽거나 누르지 않습니다. 사용자가 직접 하도록 안내하세요." : null;
    }
    private static String own(AccessibilityNodeInfo n) { CharSequence t = n.getText(), d = n.getContentDescription(), k = Build.VERSION.SDK_INT >= 26 ? n.getHintText() : null; String s = t != null && t.length() > 0 ? t.toString() : d != null && d.length() > 0 ? d.toString() : k != null ? k.toString() : ""; return s.replaceAll("\\s+", " ").trim(); }
    private static String deep(AccessibilityNodeInfo n, int lv) { StringBuilder b = new StringBuilder(own(n)); if (lv > 0) for (int i = 0; i < n.getChildCount() && b.length() < 160; i++) { AccessibilityNodeInfo c = n.getChild(i); if (c != null) { String s = deep(c, lv - 1); if (!s.isEmpty()) b.append(b.length() > 0 ? " " : "").append(s); } } return b.toString(); }
    private boolean secret;
    private void walk(AccessibilityNodeInfo n, List<String> out, Rect area, boolean in) {
        if (n == null || out.size() >= 140) return; if (!n.isVisibleToUser()) return; Rect r = new Rect(); n.getBoundsInScreen(r);
        if (n.isPassword()) { secret = true; return; }
        boolean act = n.isClickable() || n.isEditable() || n.isLongClickable(), big = r.width() * (long) r.height() * 200 > area.width() * (long) area.height();
        if (act && (big || r.width() > 20 && r.height() > 20)) {
            String s = n.isEditable() ? own(n) : deep(n, 4); nodes.add(n); names.add(s); if (s.length() > 90) s = s.substring(0, 90);
            out.add(nodes.size() + " " + (n.isEditable() ? "글칸" : n.isCheckable() ? n.isChecked() ? "켜짐" : "꺼짐" : "단추") + " " + (s.isEmpty() ? "(이름 없음)" : s)); if (!n.isEditable()) in = true;
        } else if (!in) { String s = own(n); if (!s.isEmpty()) out.add("· " + (s.length() > 160 ? s.substring(0, 160) : s)); }
        if (n.isScrollable()) { nodes.add(n); names.add("목록"); out.add(nodes.size() + " 목록(밀기)"); }
        for (int i = 0; i < n.getChildCount(); i++) walk(n.getChild(i), out, area, in);
    }
    JSONObject read() throws JSONException {
        AccessibilityNodeInfo root = getRootInActiveWindow(); String no = blocked(root); nodes.clear(); names.clear(); if (no != null) return err(no);
        seen = root.getPackageName().toString(); secret = false; Rect a = new Rect(); root.getBoundsInScreen(a); List<String> out = new ArrayList<>(); walk(root, out, a, false);
        if (secret) { nodes.clear(); names.clear(); return err("비밀번호 칸이 있는 화면입니다. 여기서는 일하지 않습니다. 사용자가 직접 입력하도록 안내하세요."); }
        return new JSONObject().put("app", Hands.label(this, seen)).put("screen", Notes.mask(String.join("\n", out)));
    }
    void act(JSONObject in, Done cb) {
        begin(); String a = in.optString("action"); int g = a.equals("back") ? GLOBAL_ACTION_BACK : a.equals("home") ? GLOBAL_ACTION_HOME : a.equals("recents") ? GLOBAL_ACTION_RECENTS : 0;
        if (g != 0) { performGlobalAction(g); after(cb); return; }
        AccessibilityNodeInfo root = getRootInActiveWindow(); String no = blocked(root); if (no != null) { cb.go(err(no)); return; }
        int i = in.optInt("id") - 1; if (!seen.contentEquals(root.getPackageName()) || i < 0 || i >= nodes.size()) { cb.go(err("화면이 바뀌었거나 번호가 없습니다. 화면을 다시 읽으세요.")); return; }
        AccessibilityNodeInfo n = nodes.get(i); String was = names.get(i); if (!n.refresh() || n.isPassword()) { cb.go(err("그 단추가 사라졌습니다. 화면을 다시 읽으세요.")); return; }
        String now = n.isScrollable() ? was : n.isEditable() ? own(n) : deep(n, 4);
        switch (a) {
            case "tap":
                if (!n.isEditable() && !now.equals(was)) { cb.go(err("그 사이 단추가 바뀌었습니다. 화면을 다시 읽으세요.")); return; }
                if (!n.isEditable() && (now.isEmpty() || ASK.matcher(now).find())) { ask(Hands.label(this, seen), now, typed, ok -> { if (!ok) { cb.go(err("사용자가 취소했거나 답하지 않았습니다. 다시 시도하지 마세요.")); return; } h.postDelayed(() -> { AccessibilityNodeInfo r2 = getRootInActiveWindow(); if (r2 == null || !seen.contentEquals(r2.getPackageName()) || !n.refresh() || !deep(n, 4).equals(now)) cb.go(err("확인하는 사이 화면이 바뀌어 누르지 않았습니다.")); else tap(n, cb); }, 250); }); return; }
                tap(n, cb); return;
            case "type": { String t = in.optString("text"); if (!n.isEditable()) { cb.go(err("글을 넣을 수 있는 칸이 아닙니다.")); return; } Bundle b = new Bundle(); b.putCharSequence(AccessibilityNodeInfo.ACTION_ARGUMENT_SET_TEXT_CHARSEQUENCE, t); n.performAction(AccessibilityNodeInfo.ACTION_FOCUS); if (!n.performAction(AccessibilityNodeInfo.ACTION_SET_TEXT, b)) cb.go(err("글을 넣지 못했습니다.")); else { typed = t; after(cb); } return; }
            case "scroll_down": case "scroll_up": if (!n.performAction(a.endsWith("down") ? AccessibilityNodeInfo.ACTION_SCROLL_FORWARD : AccessibilityNodeInfo.ACTION_SCROLL_BACKWARD)) cb.go(err("더 밀 수 없습니다.")); else after(cb); return;
            default: cb.go(err("할 수 없는 동작입니다."));
        }
    }
    private void tap(AccessibilityNodeInfo n, Done cb) {
        if (n.performAction(AccessibilityNodeInfo.ACTION_CLICK)) { after(cb); return; }
        Rect r = new Rect(); n.getBoundsInScreen(r); Path p = new Path(); p.moveTo(r.exactCenterX(), r.exactCenterY());
        if (!dispatchGesture(new GestureDescription.Builder().addStroke(new GestureDescription.StrokeDescription(p, 0, 60)).build(), null, null)) cb.go(err("누르지 못했습니다.")); else after(cb);
    }
    /** 누른 뒤 화면이 자리 잡으면 다시 읽어 돌려준다. */
    private void after(Done cb) { h.postDelayed(() -> { try { cb.go(read()); } catch (JSONException e) { cb.go(err("화면을 읽지 못했습니다.")); } }, 1100); }

    // ── 화면 위 표시: 조작 중 알림과 멈춤, 손으로 누르는 확인 ──
    void onStopPressed(Runnable r) { stop = r; }
    private int dp(float v) { return Math.round(v * getResources().getDisplayMetrics().density); }
    private WindowManager wm() { return getSystemService(WindowManager.class); }
    private LinearLayout panel(int pad) { LinearLayout b = new LinearLayout(this); GradientDrawable g = new GradientDrawable(); g.setColor(0xF2101522); g.setCornerRadius(dp(22)); g.setStroke(dp(1), 0x66FF9A52); b.setBackground(g); b.setPadding(dp(pad), dp(pad * .7f), dp(pad), dp(pad * .7f)); return b; }
    private TextView label(String t, float sp, int c) { TextView v = new TextView(this); v.setText(t); v.setTextSize(sp); v.setTextColor(c); return v; }
    void begin() {
        if (pill != null) return; LinearLayout b = panel(14); b.setGravity(Gravity.CENTER_VERTICAL); b.addView(label("후드가 조작하는 중", 15, 0xFFFFFFFF)); Button x = new Button(this); x.setText("멈춤"); x.setTextSize(15); x.setOnClickListener(v -> { Runnable r = stop; end(); if (r != null) r.run(); }); b.addView(x);
        WindowManager.LayoutParams p = new WindowManager.LayoutParams(-2, -2, WindowManager.LayoutParams.TYPE_ACCESSIBILITY_OVERLAY, WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE, PixelFormat.TRANSLUCENT); p.gravity = Gravity.TOP | Gravity.CENTER_HORIZONTAL; p.y = dp(42); try { wm().addView(b, p); pill = b; } catch (RuntimeException ignored) { }
    }
    private void drop(View v) { if (v != null) try { wm().removeView(v); } catch (RuntimeException ignored) { } }
    private interface Say { void go(boolean ok); }
    private Say waiting;
    private void answer(boolean ok) { Say s = waiting; waiting = null; drop(card); card = null; if (s != null) s.go(ok); }
    private void ask(String app, String what, String text, Say s) {
        answer(false); waiting = s; LinearLayout b = panel(22); b.setOrientation(LinearLayout.VERTICAL); b.addView(label("후드가 이 단추를 누르려고 합니다", 15, 0xFFB9C2E0)); b.addView(label(app + " · " + (what.isEmpty() ? "이름 없는 단추" : what.length() > 90 ? what.substring(0, 90) : what), 20, 0xFFFFFFFF)); if (!text.isEmpty()) b.addView(label("넣은 글: " + (text.length() > 200 ? text.substring(0, 200) + "…" : text), 15, 0xFFFFC79A));
        LinearLayout r = new LinearLayout(this); for (boolean ok : new boolean[]{false, true}) { Button x = new Button(this); x.setText(ok ? "실행" : "취소"); x.setTextSize(18); x.setMinHeight(dp(56)); x.setFilterTouchesWhenObscured(true); x.setOnClickListener(v -> answer(ok)); r.addView(x, new LinearLayout.LayoutParams(0, -2, 1)); } b.addView(r, new LinearLayout.LayoutParams(-1, -2));
        WindowManager.LayoutParams p = new WindowManager.LayoutParams(Math.min(getResources().getDisplayMetrics().widthPixels - dp(28), dp(460)), -2, WindowManager.LayoutParams.TYPE_ACCESSIBILITY_OVERLAY, WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE, PixelFormat.TRANSLUCENT); p.gravity = Gravity.CENTER;
        try { wm().addView(b, p); card = b; } catch (RuntimeException e) { answer(false); return; } h.postDelayed(() -> { if (waiting == s) answer(false); }, 25000);
    }
    void end() { h.post(() -> { answer(false); drop(pill); pill = null; nodes.clear(); names.clear(); typed = ""; seen = ""; }); }
}
