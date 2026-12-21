package vn.lichviet.giale;

import java.util.Calendar;
import java.util.TimeZone;

/**
 * Astronomical Vietnamese Lunar Calendar Engine (Ho Ngoc Duc algorithm, UTC+7)
 * Runs natively on Android for Home Screen & Lock Screen Widgets without opening the app.
 */
public final class LunarCalendarHelper {
    private static final double PI = Math.PI;
    private static final double VN_TZ = 7.0;

    private static final String[] CAN = {
        "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"
    };
    private static final String[] CHI = {
        "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"
    };
    private static final String[] WEEKDAYS = {
        "Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"
    };
    private static final String[] HOANG_DAO_STARS = {
        "Thanh Long", "Minh Đường", "Thiên Hình", "Chu Tước",
        "Kim Quỹ", "Thiên Đức", "Bạch Hổ", "Ngọc Đường",
        "Thiên Lao", "Huyền Vũ", "Tư Mệnh", "Câu Trần"
    };
    private static final boolean[] HOANG_DAO_GOOD = {
        true, true, false, false, true, true, false, true, false, false, true, false
    };
    private static final int[] MONTH_STAR_START_CHI = { 0, 2, 4, 6, 8, 10, 0, 2, 4, 6, 8, 10 };

    public static final class DaySnapshot {
        public final int solarDay;
        public final int solarMonth;
        public final int solarYear;
        public final String weekdayName;
        public final int lunarDay;
        public final int lunarMonth;
        public final int lunarYear;
        public final boolean lunarLeap;
        public final String dayCanChi;
        public final String monthCanChi;
        public final String yearCanChi;
        public final boolean isHoangDao;
        public final String starName;
        public final String holiday;

        public DaySnapshot(
            int solarDay, int solarMonth, int solarYear, String weekdayName,
            int lunarDay, int lunarMonth, int lunarYear, boolean lunarLeap,
            String dayCanChi, String monthCanChi, String yearCanChi,
            boolean isHoangDao, String starName, String holiday
        ) {
            this.solarDay = solarDay;
            this.solarMonth = solarMonth;
            this.solarYear = solarYear;
            this.weekdayName = weekdayName;
            this.lunarDay = lunarDay;
            this.lunarMonth = lunarMonth;
            this.lunarYear = lunarYear;
            this.lunarLeap = lunarLeap;
            this.dayCanChi = dayCanChi;
            this.monthCanChi = monthCanChi;
            this.yearCanChi = yearCanChi;
            this.isHoangDao = isHoangDao;
            this.starName = starName;
            this.holiday = holiday;
        }
    }

    private static int jdFromDate(int dd, int mm, int yy) {
        int a = (14 - mm) / 12;
        int y = yy + 4800 - a;
        int m = mm + 12 * a - 3;
        int jd = dd + (153 * m + 2) / 5 + 365 * y + y / 4 - y / 100 + y / 400 - 32045;
        if (jd < 2299161) {
            jd = dd + (153 * m + 2) / 5 + 365 * y + y / 4 - 32083;
        }
        return jd;
    }

    private static double newMoon(int k) {
        double T = k / 1236.85;
        double T2 = T * T;
        double T3 = T2 * T;
        double dr = PI / 180.0;
        double Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
        Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
        double M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
        double Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
        double F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
        double C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
        C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
        C1 -= 0.0004 * Math.sin(dr * 3 * Mpr);
        C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
        C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
        C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
        C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
        double deltat;
        if (T < -11) {
            deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
        } else {
            deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
        }
        return Jd1 + C1 - deltat;
    }

    private static int getNewMoonDay(int k) {
        return (int) Math.floor(newMoon(k) + 0.5 + VN_TZ / 24.0);
    }

    private static int getSunLongitude(int jdn) {
        double T = (jdn - 2451545.5 - VN_TZ / 24.0) / 36525.0;
        double T2 = T * T;
        double dr = PI / 180.0;
        double M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
        double L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
        double DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
        DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
        double L = (L0 + DL) * dr;
        L = L - PI * 2 * Math.floor(L / (PI * 2));
        return (int) Math.floor((L / PI) * 6.0);
    }

    private static int getLunarMonth11(int yy) {
        int off = jdFromDate(31, 12, yy) - 2415021;
        int k = (int) Math.floor(off / 29.530588853);
        int nm = getNewMoonDay(k);
        if (getSunLongitude(nm) >= 9) {
            nm = getNewMoonDay(k - 1);
        }
        return nm;
    }

    private static int getLeapMonthOffset(int a11) {
        int k = (int) Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
        int last;
        int i = 1;
        int arc = getSunLongitude(getNewMoonDay(k + i));
        do {
            last = arc;
            i++;
            arc = getSunLongitude(getNewMoonDay(k + i));
        } while (arc != last && i < 14);
        return i - 1;
    }

    private static String lookupHoliday(int sd, int sm, int ld, int lm, boolean isLeap) {
        if (!isLeap) {
            if (ld == 1 && lm == 1) return "Mùng 1 Tết Nguyên Đán";
            if (ld == 2 && lm == 1) return "Mùng 2 Tết Nguyên Đán";
            if (ld == 3 && lm == 1) return "Mùng 3 Tết Nguyên Đán";
            if (ld == 15 && lm == 1) return "Rằm Tháng Giêng";
            if (ld == 10 && lm == 3) return "Giỗ Tổ Hùng Vương";
            if (ld == 15 && lm == 4) return "Lễ Phật Đản";
            if (ld == 5 && lm == 5) return "Tết Đoan Ngọ";
            if (ld == 15 && lm == 7) return "Lễ Vu Lan Báo Hiếu";
            if (ld == 15 && lm == 8) return "Tết Trung Thu";
            if (ld == 23 && lm == 12) return "Ông Công Ông Táo";
            if (ld == 1) return "Ngày Mùng 1 (Sóc)";
            if (ld == 15) return "Ngày Rằm (Vọng)";
        }
        if (sd == 1 && sm == 1) return "Tết Dương Lịch";
        if (sd == 30 && sm == 4) return "Giải Phóng Miền Nam";
        if (sd == 1 && sm == 5) return "Quốc Tế Lao Động";
        if (sd == 2 && sm == 9) return "Quốc Khánh 2/9";
        return "";
    }

    public static DaySnapshot getToday() {
        Calendar cal = Calendar.getInstance(TimeZone.getTimeZone("Asia/Ho_Chi_Minh"));
        int dd = cal.get(Calendar.DAY_OF_MONTH);
        int mm = cal.get(Calendar.MONTH) + 1;
        int yy = cal.get(Calendar.YEAR);
        int wdIdx = cal.get(Calendar.DAY_OF_WEEK) - 1; // 0 = Sunday

        int dayNumber = jdFromDate(dd, mm, yy);
        int k = (int) Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
        int monthStart = getNewMoonDay(k + 1);
        if (monthStart > dayNumber) {
            monthStart = getNewMoonDay(k);
        }
        int a11 = getLunarMonth11(yy);
        int b11 = a11;
        int lunarYear;
        if (a11 >= monthStart) {
            lunarYear = yy;
            a11 = getLunarMonth11(yy - 1);
        } else {
            lunarYear = yy + 1;
            b11 = getLunarMonth11(yy + 1);
        }
        int lunarDay = dayNumber - monthStart + 1;
        int diff = (monthStart - a11) / 29;
        boolean lunarLeap = false;
        int lunarMonth = diff + 11;
        if (b11 - a11 > 365) {
            int leapMonthDiff = getLeapMonthOffset(a11);
            if (diff >= leapMonthDiff) {
                lunarMonth = diff + 10;
                if (diff == leapMonthDiff) {
                    lunarLeap = true;
                }
            }
        }
        if (lunarMonth > 12) lunarMonth -= 12;
        if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;

        int dayCan = ((dayNumber + 9) % 10 + 10) % 10;
        int dayChi = ((dayNumber + 1) % 12 + 12) % 12;
        int yearCan = ((lunarYear + 6) % 10 + 10) % 10;
        int yearChi = ((lunarYear + 8) % 12 + 12) % 12;
        int monthCan = ((lunarYear * 12 + lunarMonth + 3) % 10 + 10) % 10;
        int monthChi = ((lunarMonth + 1) % 12 + 12) % 12;

        int starStart = MONTH_STAR_START_CHI[((lunarMonth - 1) % 12 + 12) % 12];
        int starIdx = ((dayChi - starStart) % 12 + 12) % 12;

        return new DaySnapshot(
            dd, mm, yy, WEEKDAYS[Math.max(0, Math.min(6, wdIdx))],
            lunarDay, lunarMonth, lunarYear, lunarLeap,
            CAN[dayCan] + " " + CHI[dayChi],
            CAN[monthCan] + " " + CHI[monthChi],
            CAN[yearCan] + " " + CHI[yearChi],
            HOANG_DAO_GOOD[starIdx],
            HOANG_DAO_STARS[starIdx],
            lookupHoliday(dd, mm, lunarDay, lunarMonth, lunarLeap)
        );
    }
}
