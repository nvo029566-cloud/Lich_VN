package vn.lichviet.giale;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

public class LichVietCountdownWidgetProvider extends AppWidgetProvider {

    public static void updateWidget(Context context, AppWidgetManager mgr, int appWidgetId) {
        LunarCalendarHelper.DaySnapshot snap = LunarCalendarHelper.getToday();
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_countdown);

        // Quick next major milestone readout (Ông Táo / Tết / Rằm)
        String eventTitle;
        int daysLeft;
        if (snap.lunarMonth == 12 && snap.lunarDay < 23) {
            eventTitle = "Ông Công Ông Táo (23 Chạp)";
            daysLeft = 23 - snap.lunarDay;
        } else if (snap.lunarMonth == 12) {
            eventTitle = "Mùng 1 Tết Nguyên Đán";
            daysLeft = Math.max(1, 30 - snap.lunarDay);
        } else if (snap.lunarDay < 15) {
            eventTitle = "Rằm Tháng " + snap.lunarMonth + " Âm Lịch";
            daysLeft = 15 - snap.lunarDay;
        } else {
            eventTitle = "Mùng 1 Tháng " + (snap.lunarMonth == 12 ? 1 : snap.lunarMonth + 1) + " ÂL";
            daysLeft = Math.max(1, 30 - snap.lunarDay);
        }

        views.setTextViewText(R.id.cd_days_number, String.valueOf(daysLeft));
        views.setTextViewText(R.id.cd_event_title, eventTitle);
        views.setTextViewText(R.id.cd_lunar_today, "Hôm nay: " + snap.lunarDay + "/" + snap.lunarMonth + " ÂL • " + snap.dayCanChi);

        Intent launchIntent = new Intent(context, MainActivity.class);
        launchIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(
            context,
            1,
            launchIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        views.setOnClickPendingIntent(R.id.cd_widget_root, pi);
        mgr.updateAppWidget(appWidgetId, views);
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager mgr, int[] ids) {
        for (int id : ids) updateWidget(context, mgr, id);
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        String action = intent != null ? intent.getAction() : null;
        if (Intent.ACTION_DATE_CHANGED.equals(action) || Intent.ACTION_TIME_CHANGED.equals(action)) {
            AppWidgetManager mgr = AppWidgetManager.getInstance(context);
            int[] ids = mgr.getAppWidgetIds(new ComponentName(context, LichVietCountdownWidgetProvider.class));
            onUpdate(context, mgr, ids);
        }
    }
}
