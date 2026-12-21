package vn.lichviet.giale;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

public class LichVietWidgetProvider extends AppWidgetProvider {

    public static void updateAppWidget(Context context, AppWidgetManager appWidgetManager, int appWidgetId) {
        LunarCalendarHelper.DaySnapshot snap = LunarCalendarHelper.getToday();
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_lich_viet);

        views.setTextViewText(R.id.widget_month_year, "Tháng " + snap.solarMonth + " / " + snap.solarYear);
        views.setTextViewText(R.id.widget_solar_day, String.valueOf(snap.solarDay));
        views.setTextViewText(R.id.widget_weekday, snap.weekdayName.toUpperCase());

        String lunarDateText = snap.lunarDay + "/" + snap.lunarMonth + (snap.lunarLeap ? " (N)" : "") + " ÂL";
        views.setTextViewText(R.id.widget_lunar_date, lunarDateText);
        views.setTextViewText(R.id.widget_can_chi, "Ngày " + snap.dayCanChi + " • Năm " + snap.yearCanChi);

        String statusText = snap.holiday.isEmpty()
            ? (snap.isHoangDao ? "✦ HOÀNG ĐẠO (" + snap.starName + ")" : "✦ TỊNH NHẬT (" + snap.starName + ")")
            : "✦ " + snap.holiday;
        views.setTextViewText(R.id.widget_status_badge, statusText);
        views.setInt(
            R.id.widget_status_badge,
            "setBackgroundResource",
            snap.isHoangDao ? R.drawable.widget_pill_green : R.drawable.widget_pill_red
        );

        Intent launchIntent = new Intent(context, MainActivity.class);
        launchIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pendingIntent = PendingIntent.getActivity(
            context,
            0,
            launchIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        views.setOnClickPendingIntent(R.id.widget_root, pendingIntent);

        appWidgetManager.updateAppWidget(appWidgetId, views);
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        for (int appWidgetId : appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId);
        }
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        String action = intent != null ? intent.getAction() : null;
        if (Intent.ACTION_DATE_CHANGED.equals(action)
            || Intent.ACTION_TIME_CHANGED.equals(action)
            || Intent.ACTION_TIMEZONE_CHANGED.equals(action)
            || Intent.ACTION_BOOT_COMPLETED.equals(action)) {
            AppWidgetManager mgr = AppWidgetManager.getInstance(context);
            int[] ids = mgr.getAppWidgetIds(new ComponentName(context, LichVietWidgetProvider.class));
            onUpdate(context, mgr, ids);
        }
    }
}
