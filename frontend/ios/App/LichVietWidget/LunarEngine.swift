import Foundation

struct LunarSnapshot {
    let solarDay: Int
    let solarMonth: Int
    let solarYear: Int
    let weekdayName: String
    let lunarDay: Int
    let lunarMonth: Int
    let lunarYear: Int
    let lunarLeap: Bool
    let dayCanChi: String
    let monthCanChi: String
    let yearCanChi: String
    let isHoangDao: Bool
    let starName: String
    let holiday: String
    let hyThan: String
    let taiThan: String
}

struct MonthGridCell: Identifiable {
    let id: Int
    let solarDay: Int?
    let lunarLabel: String
    let isToday: Bool
    let isSunday: Bool
    let isHoangDao: Bool
    let isSpecialLunar: Bool
}

struct UpcomingHolidayInfo {
    let title: String
    let lunarDesc: String
    let solarDateText: String
    let daysLeft: Int
}

enum LunarEngine {
    private static let pi = Double.pi
    private static let vnTz = 7.0
    private static let can = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"]
    private static let chi = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"]
    private static let weekdays = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"]
    private static let stars = [
        "Thanh Long", "Minh Đường", "Thiên Hình", "Chu Tước",
        "Kim Quỹ", "Thiên Đức", "Bạch Hổ", "Ngọc Đường",
        "Thiên Lao", "Huyền Vũ", "Tư Mệnh", "Câu Trần"
    ]
    private static let starGood = [true, true, false, false, true, true, false, true, false, false, true, false]
    private static let monthStartChi = [0, 2, 4, 6, 8, 10, 0, 2, 4, 6, 8, 10]
    private static let hyThanByCan = ["Đông Bắc", "Tây Bắc", "Tây Nam", "Chính Nam", "Đông Nam", "Đông Bắc", "Tây Bắc", "Tây Nam", "Chính Nam", "Đông Nam"]
    private static let taiThanByCan = ["Đông Nam", "Đông Nam", "Chính Đông", "Chính Đông", "Chính Bắc", "Chính Nam", "Tây Nam", "Tây Nam", "Chính Tây", "Tây Bắc"]

    static func jdFromDate(_ dd: Int, _ mm: Int, _ yy: Int) -> Int {
        let a = (14 - mm) / 12
        let y = yy + 4800 - a
        let m = mm + 12 * a - 3
        var jd = dd + (153 * m + 2) / 5 + 365 * y + y / 4 - y / 100 + y / 400 - 32045
        if jd < 2299161 {
            jd = dd + (153 * m + 2) / 5 + 365 * y + y / 4 - 32083
        }
        return jd
    }

    private static func jdToDate(_ jd: Int) -> (day: Int, month: Int, year: Int) {
        let a: Int
        let b: Int
        let c: Int
        if jd > 2299160 {
            a = jd + 32044
            b = (4 * a + 3) / 146097
            c = a - (b * 146097) / 4
        } else {
            b = 0
            c = jd + 32082
        }
        let d = (4 * c + 3) / 1461
        let e = c - (1461 * d) / 4
        let m = (5 * e + 2) / 153
        let day = e - (153 * m + 2) / 5 + 1
        let month = m + 3 - 12 * (m / 10)
        let year = b * 100 + d - 4800 + m / 10
        return (day, month, year)
    }

    private static func newMoon(_ k: Int) -> Double {
        let kd = Double(k)
        let T = kd / 1236.85
        let T2 = T * T
        let T3 = T2 * T
        let dr = pi / 180.0
        var jd1 = 2415020.75933 + 29.53058868 * kd + 0.0001178 * T2 - 0.000000155 * T3
        jd1 += 0.00033 * sin((166.56 + 132.87 * T - 0.009173 * T2) * dr)
        let M = 359.2242 + 29.10535608 * kd - 0.0000333 * T2 - 0.00000347 * T3
        let Mpr = 306.0253 + 385.81691806 * kd + 0.0107306 * T2 + 0.00001236 * T3
        let F = 21.2964 + 390.67050646 * kd - 0.0016528 * T2 - 0.00000239 * T3
        var c1 = (0.1734 - 0.000393 * T) * sin(M * dr) + 0.0021 * sin(2 * dr * M)
        c1 = c1 - 0.4068 * sin(Mpr * dr) + 0.0161 * sin(dr * 2 * Mpr)
        c1 -= 0.0004 * sin(dr * 3 * Mpr)
        c1 = c1 + 0.0104 * sin(dr * 2 * F) - 0.0051 * sin(dr * (M + Mpr))
        c1 = c1 - 0.0074 * sin(dr * (M - Mpr)) + 0.0004 * sin(dr * (2 * F + M))
        c1 = c1 - 0.0004 * sin(dr * (2 * F - M)) - 0.0006 * sin(dr * (2 * F + Mpr))
        c1 = c1 + 0.0010 * sin(dr * (2 * F - Mpr)) + 0.0005 * sin(dr * (2 * Mpr + M))
        let deltat: Double
        if T < -11 {
            deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
        } else {
            deltat = -0.000278 + 0.000265 * T + 0.000262 * T2
        }
        return jd1 + c1 - deltat
    }

    private static func getNewMoonDay(_ k: Int) -> Int {
        Int(floor(newMoon(k) + 0.5 + vnTz / 24.0))
    }

    private static func getSunLongitude(_ jdn: Int) -> Int {
        let T = (Double(jdn) - 2451545.5 - vnTz / 24.0) / 36525.0
        let T2 = T * T
        let dr = pi / 180.0
        let M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2
        let L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2
        var DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * sin(dr * M)
        DL += (0.019993 - 0.000101 * T) * sin(dr * 2 * M) + 0.000290 * sin(dr * 3 * M)
        var L = (L0 + DL) * dr
        L -= pi * 2 * floor(L / (pi * 2))
        return Int(floor((L / pi) * 6.0))
    }

    private static func getLunarMonth11(_ yy: Int) -> Int {
        let off = jdFromDate(31, 12, yy) - 2415021
        let k = Int(floor(Double(off) / 29.530588853))
        var nm = getNewMoonDay(k)
        if getSunLongitude(nm) >= 9 {
            nm = getNewMoonDay(k - 1)
        }
        return nm
    }

    private static func getLeapMonthOffset(_ a11: Int) -> Int {
        let k = Int(floor((Double(a11) - 2415021.076998695) / 29.530588853 + 0.5))
        var last = 0
        var i = 1
        var arc = getSunLongitude(getNewMoonDay(k + i))
        repeat {
            last = arc
            i += 1
            arc = getSunLongitude(getNewMoonDay(k + i))
        } while arc != last && i < 14
        return i - 1
    }

    static func convertLunar2Solar(lunarDay: Int, lunarMonth: Int, lunarYear: Int) -> (day: Int, month: Int, year: Int, jd: Int) {
        let a11: Int
        let b11: Int
        if lunarMonth < 11 {
            a11 = getLunarMonth11(lunarYear - 1)
            b11 = getLunarMonth11(lunarYear)
        } else {
            a11 = getLunarMonth11(lunarYear)
            b11 = getLunarMonth11(lunarYear + 1)
        }
        let k = Int(floor(0.5 + (Double(a11) - 2415021.076998695) / 29.530588853))
        var off = lunarMonth - 11
        if off < 0 { off += 12 }
        if b11 - a11 > 365 {
            let leapOff = getLeapMonthOffset(a11)
            var leapMonth = leapOff - 2
            if leapMonth < 0 { leapMonth += 12 }
            if off >= leapOff { off += 1 }
        }
        let monthStart = getNewMoonDay(k + off)
        let jd = monthStart + lunarDay - 1
        let d = jdToDate(jd)
        return (d.day, d.month, d.year, jd)
    }

    private static func lookupHoliday(sd: Int, sm: Int, ld: Int, lm: Int, leap: Bool) -> String {
        if !leap {
            if ld == 1 && lm == 1 { return "Mùng 1 Tết" }
            if ld == 2 && lm == 1 { return "Mùng 2 Tết" }
            if ld == 3 && lm == 1 { return "Mùng 3 Tết" }
            if ld == 15 && lm == 1 { return "Rằm Tháng Giêng" }
            if ld == 10 && lm == 3 { return "Giỗ Tổ Hùng Vương" }
            if ld == 15 && lm == 4 { return "Lễ Phật Đản" }
            if ld == 5 && lm == 5 { return "Tết Đoan Ngọ" }
            if ld == 15 && lm == 7 { return "Lễ Vu Lan" }
            if ld == 15 && lm == 8 { return "Tết Trung Thu" }
            if ld == 23 && lm == 12 { return "Ông Công Ông Táo" }
            if ld == 1 { return "Mùng 1 Âm Lịch" }
            if ld == 15 { return "Ngày Rằm ÂL" }
        }
        if sd == 1 && sm == 1 { return "Tết Dương Lịch" }
        if sd == 30 && sm == 4 { return "Giải Phóng MN" }
        if sd == 1 && sm == 5 { return "Quốc Tế LĐ" }
        if sd == 2 && sm == 9 { return "Quốc Khánh 2/9" }
        return ""
    }

    static func snapshot(day dd: Int, month mm: Int, year yy: Int, weekdayIdx wdIdx: Int) -> LunarSnapshot {
        let dayNumber = jdFromDate(dd, mm, yy)
        let k = Int(floor((Double(dayNumber) - 2415021.076998695) / 29.530588853))
        var monthStart = getNewMoonDay(k + 1)
        if monthStart > dayNumber {
            monthStart = getNewMoonDay(k)
        }
        var a11 = getLunarMonth11(yy)
        var b11 = a11
        var lunarYear: Int
        if a11 >= monthStart {
            lunarYear = yy
            a11 = getLunarMonth11(yy - 1)
        } else {
            lunarYear = yy + 1
            b11 = getLunarMonth11(yy + 1)
        }
        let lunarDay = dayNumber - monthStart + 1
        let diff = (monthStart - a11) / 29
        var lunarLeap = false
        var lunarMonth = diff + 11
        if b11 - a11 > 365 {
            let leapMonthDiff = getLeapMonthOffset(a11)
            if diff >= leapMonthDiff {
                lunarMonth = diff + 10
                if diff == leapMonthDiff {
                    lunarLeap = true
                }
            }
        }
        if lunarMonth > 12 { lunarMonth -= 12 }
        if lunarMonth >= 11 && diff < 4 { lunarYear -= 1 }

        let dayCan = ((dayNumber + 9) % 10 + 10) % 10
        let dayChi = ((dayNumber + 1) % 12 + 12) % 12
        let yearCan = ((lunarYear + 6) % 10 + 10) % 10
        let yearChi = ((lunarYear + 8) % 12 + 12) % 12
        let monthCan = ((lunarYear * 12 + lunarMonth + 3) % 10 + 10) % 10
        let monthChi = ((lunarMonth + 1) % 12 + 12) % 12

        let startChi = monthStartChi[((lunarMonth - 1) % 12 + 12) % 12]
        let starIdx = ((dayChi - startChi) % 12 + 12) % 12

        return LunarSnapshot(
            solarDay: dd,
            solarMonth: mm,
            solarYear: yy,
            weekdayName: weekdays[max(0, min(6, wdIdx))],
            lunarDay: lunarDay,
            lunarMonth: lunarMonth,
            lunarYear: lunarYear,
            lunarLeap: lunarLeap,
            dayCanChi: "\(can[dayCan]) \(chi[dayChi])",
            monthCanChi: "\(can[monthCan]) \(chi[monthChi])",
            yearCanChi: "\(can[yearCan]) \(chi[yearChi])",
            isHoangDao: starGood[starIdx],
            starName: stars[starIdx],
            holiday: lookupHoliday(sd: dd, sm: mm, ld: lunarDay, lm: lunarMonth, leap: lunarLeap),
            hyThan: hyThanByCan[dayCan],
            taiThan: taiThanByCan[dayCan]
        )
    }

    static func snapshot(for date: Date = Date()) -> LunarSnapshot {
        var cal = Calendar(identifier: .gregorian)
        cal.timeZone = TimeZone(identifier: "Asia/Ho_Chi_Minh") ?? TimeZone(secondsFromGMT: 7 * 3600)!
        let comps = cal.dateComponents([.year, .month, .day, .weekday], from: date)
        return snapshot(
            day: comps.day ?? 1,
            month: comps.month ?? 1,
            year: comps.year ?? 2026,
            weekdayIdx: (comps.weekday ?? 1) - 1
        )
    }

    static func monthGrid(for date: Date = Date()) -> [MonthGridCell] {
        var cal = Calendar(identifier: .gregorian)
        cal.timeZone = TimeZone(identifier: "Asia/Ho_Chi_Minh") ?? TimeZone(secondsFromGMT: 7 * 3600)!
        let comps = cal.dateComponents([.year, .month, .day], from: date)
        let year = comps.year ?? 2026
        let month = comps.month ?? 1
        let todayDay = comps.day ?? 1

        guard let firstOfMonth = cal.date(from: DateComponents(year: year, month: month, day: 1)),
              let range = cal.range(of: .day, in: .month, for: firstOfMonth) else {
            return []
        }

        let firstWeekday = cal.component(.weekday, from: firstOfMonth) // 1=Sun, 2=Mon...
        let leadingBlanks = (firstWeekday + 5) % 7 // Mon=0 ... Sun=6
        var cells: [MonthGridCell] = []

        for i in 0..<leadingBlanks {
            cells.append(MonthGridCell(id: i, solarDay: nil, lunarLabel: "", isToday: false, isSunday: false, isHoangDao: false, isSpecialLunar: false))
        }

        for d in range {
            let wd = (leadingBlanks + d - 1) % 7 // 6 = Sunday
            let snap = snapshot(day: d, month: month, year: year, weekdayIdx: (wd + 1) % 7)
            let lStr = snap.lunarDay == 1 ? "1/\(snap.lunarMonth)" : "\(snap.lunarDay)"
            cells.append(MonthGridCell(
                id: leadingBlanks + d,
                solarDay: d,
                lunarLabel: lStr,
                isToday: d == todayDay,
                isSunday: wd == 6,
                isHoangDao: snap.isHoangDao,
                isSpecialLunar: snap.lunarDay == 1 || snap.lunarDay == 15
            ))
        }
        return cells
    }

    static func nextMajorHoliday(for date: Date = Date()) -> UpcomingHolidayInfo {
        let today = snapshot(for: date)
        let todayJd = jdFromDate(today.solarDay, today.solarMonth, today.solarYear)

        let milestones: [(String, String, Int, Int)] = [
            ("Ông Công Ông Táo", "23 tháng Chạp ÂL", 23, 12),
            ("Tết Nguyên Đán", "Mùng 1 Tết ÂL", 1, 1),
            ("Rằm Tháng Giêng", "15/1 Âm lịch", 15, 1),
            ("Giỗ Tổ Hùng Vương", "10/3 Âm lịch", 10, 3),
            ("Lễ Phật Đản", "15/4 Âm lịch", 15, 4),
            ("Tết Đoan Ngọ", "5/5 Âm lịch", 5, 5),
            ("Lễ Vu Lan", "15/7 Âm lịch", 15, 7),
            ("Tết Trung Thu", "15/8 Âm lịch", 15, 8)
        ]

        var best: UpcomingHolidayInfo?
        for (title, desc, ld, lm) in milestones {
            var target = convertLunar2Solar(lunarDay: ld, lunarMonth: lm, lunarYear: today.lunarYear)
            if target.jd < todayJd {
                target = convertLunar2Solar(lunarDay: ld, lunarMonth: lm, lunarYear: today.lunarYear + 1)
            }
            let diff = max(0, target.jd - todayJd)
            let solarText = String(format: "%02d/%02d/%04d", target.day, target.month, target.year)
            let candidate = UpcomingHolidayInfo(title: title, lunarDesc: desc, solarDateText: solarText, daysLeft: diff)
            if best == nil || candidate.daysLeft < best!.daysLeft {
                best = candidate
            }
        }
        return best ?? UpcomingHolidayInfo(title: "Tết Nguyên Đán", lunarDesc: "Mùng 1 Tết ÂL", solarDateText: "06/02/2027", daysLeft: 47)
    }
}
