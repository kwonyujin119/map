package io.github.kwonyujin119.map;

import android.app.*;
import android.content.*;

/** 껐다 켠 뒤에는 안드로이드가 마이크 서비스를 스스로 시작하지 못하게 막는다. 눌러서 깨우는 알림만 띄운다. */
public class BootReceiver extends BroadcastReceiver {
    @Override public void onReceive(Context c, Intent i) {
        if (!EarService.pref(c).getBoolean(EarService.ON, true) || !EarService.mic(c)) return; EarService.channels(c);
        c.getSystemService(NotificationManager.class).notify(3, new Notification.Builder(c, "ear").setSmallIcon(R.drawable.ic_ear).setContentTitle("후드가 쉬고 있습니다").setContentText("한 번 누르면 다시 ‘후드’를 기다립니다").setAutoCancel(true).setContentIntent(PendingIntent.getActivity(c, 5, new Intent(c, MainActivity.class), PendingIntent.FLAG_IMMUTABLE)).build());
    }
}
