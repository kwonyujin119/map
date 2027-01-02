package io.github.kwonyujin119.map;

import android.app.Notification;
import android.os.Bundle;
import android.service.notification.*;
import org.json.*;

/** 떠 있는 알림을 읽는다. 저장하지 않고, 물어볼 때만 꺼내 준다. 인증번호는 가린다. */
public class Notes extends NotificationListenerService {
    static volatile Notes me;
    @Override public void onListenerConnected() { me = this; }
    @Override public void onListenerDisconnected() { me = null; }
    static String mask(String s) { return s.matches("(?is).*(인증|본인확인|일회용|비밀번호|otp|code|verif).*") ? s.replaceAll("\\d[\\d\\- ]{2,}\\d", "[가림]") : s; }
    JSONArray list() throws JSONException {
        JSONArray o = new JSONArray(); StatusBarNotification[] all; try { all = getActiveNotifications(); } catch (RuntimeException e) { return o; } if (all == null) return o;
        for (StatusBarNotification n : all) {
            if (o.length() >= 20) break; if (n.getPackageName().equals(getPackageName()) || n.isOngoing() || (n.getNotification().flags & Notification.FLAG_GROUP_SUMMARY) != 0) continue;
            Bundle x = n.getNotification().extras; CharSequence t = x.getCharSequence(Notification.EXTRA_TITLE), b = x.getCharSequence(Notification.EXTRA_BIG_TEXT); if (b == null) b = x.getCharSequence(Notification.EXTRA_TEXT); if (t == null && b == null) continue;
            String s = (t == null ? "" : t) + "\n" + (b == null ? "" : b); s = mask(s); if (s.length() > 300) s = s.substring(0, 300);
            o.put(new JSONObject().put("app", Hands.label(this, n.getPackageName())).put("minutes_ago", (System.currentTimeMillis() - n.getPostTime()) / 60000).put("text", s));
        }
        return o;
    }
}
