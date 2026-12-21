import WidgetKit
import SwiftUI

struct LichVietEntry: TimelineEntry {
    let date: Date
    let snap: LunarSnapshot
    let monthCells: [MonthGridCell]
    let nextHoliday: UpcomingHolidayInfo
}

struct LichVietProvider: TimelineProvider {
    private func makeEntry(for date: Date) -> LichVietEntry {
        LichVietEntry(
            date: date,
            snap: LunarEngine.snapshot(for: date),
            monthCells: LunarEngine.monthGrid(for: date),
            nextHoliday: LunarEngine.nextMajorHoliday(for: date)
        )
    }

    func placeholder(in context: Context) -> LichVietEntry {
        makeEntry(for: Date())
    }

    func getSnapshot(in context: Context, completion: @escaping (LichVietEntry) -> Void) {
        completion(makeEntry(for: Date()))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<LichVietEntry>) -> Void) {
        var cal = Calendar(identifier: .gregorian)
        cal.timeZone = TimeZone(identifier: "Asia/Ho_Chi_Minh") ?? TimeZone(secondsFromGMT: 7 * 3600)!
        let now = Date()
        var entries: [LichVietEntry] = [makeEntry(for: now)]
        let startOfToday = cal.startOfDay(for: now)
        for offset in 1...3 {
            if let nextMidnight = cal.date(byAdding: .day, value: offset, to: startOfToday)?.addingTimeInterval(5) {
                entries.append(makeEntry(for: nextMidnight))
            }
        }
        completion(Timeline(entries: entries, policy: .atEnd))
    }
}

private let crimsonDark = Color(red: 0.43, green: 0.07, blue: 0.07)
private let crimsonMain = Color(red: 0.55, green: 0.12, blue: 0.12)
private let goldBorder = Color(red: 0.96, green: 0.62, blue: 0.04)
private let creamPaper = Color(red: 0.98, green: 0.95, blue: 0.89)
private let inkDark = Color(red: 0.17, green: 0.07, blue: 0.03)
private let jadeGreen = Color(red: 0.08, green: 0.50, blue: 0.24)

// MARK: - WIDGET 1: LỊCH NGÀY & LỊCH THÁNG ÂM DƯƠNG (Small, Medium, Large 4x4 + Lock Screen)
struct LichVietWidgetEntryView: View {
    @Environment(\.widgetFamily) private var family
    let entry: LichVietEntry

    private var snap: LunarSnapshot { entry.snap }
    private var lunarShort: String {
        "\(snap.lunarDay)/\(snap.lunarMonth)\(snap.lunarLeap ? "N" : "")"
    }

    var body: some View {
        switch family {
        case .accessoryInline:
            Text("ÂL \(lunarShort) • \(snap.dayCanChi) • \(snap.isHoangDao ? "Hoàng Đạo" : "Tịnh Nhật")")

        case .accessoryCircular:
            ZStack {
                AccessoryWidgetBackground()
                VStack(spacing: 1) {
                    Text("ÂM LỊCH")
                        .font(.system(size: 8, weight: .bold))
                        .opacity(0.8)
                    Text(lunarShort)
                        .font(.system(size: 16, weight: .heavy, design: .serif))
                        .minimumScaleFactor(0.75)
                    Text(snap.dayCanChi.split(separator: " ").last.map(String.init) ?? "")
                        .font(.system(size: 9, weight: .semibold))
                }
            }

        case .accessoryRectangular:
            VStack(alignment: .leading, spacing: 2) {
                Text("✦ ÂM LỊCH \(lunarShort) • \(snap.yearCanChi)")
                    .font(.system(size: 11.5, weight: .heavy, design: .serif))
                    .lineLimit(1)
                Text("Ngày \(snap.dayCanChi) • Hỷ: \(snap.hyThan)")
                    .font(.system(size: 10.5, weight: .semibold))
                    .lineLimit(1)
                Text(snap.holiday.isEmpty ? (snap.isHoangDao ? "Hoàng Đạo (\(snap.starName))" : "Tịnh Nhật (\(snap.starName))") : snap.holiday)
                    .font(.system(size: 10.5, weight: .medium))
                    .opacity(0.85)
                    .lineLimit(1)
            }

        case .systemLarge:
            largeMonthView

        case .systemMedium:
            mediumHomeView

        default:
            smallHomeView
        }
    }

    private var smallHomeView: some View {
        VStack(spacing: 0) {
            HStack {
                Text("LỊCH VIỆT")
                    .font(.system(size: 10, weight: .heavy))
                    .foregroundColor(Color(red: 1.0, green: 0.95, blue: 0.78))
                Spacer()
                Text("T\(snap.solarMonth)/\(snap.solarYear)")
                    .font(.system(size: 10, weight: .bold))
                    .foregroundColor(Color(red: 0.99, green: 0.90, blue: 0.54))
            }
            .padding(.horizontal, 10)
            .padding(.vertical, 6)
            .background(crimsonMain)

            Rectangle().fill(goldBorder).frame(height: 1.5)

            VStack(spacing: 2) {
                Text("\(snap.solarDay)")
                    .font(.system(size: 42, weight: .bold, design: .serif))
                    .foregroundColor(crimsonMain)
                    .minimumScaleFactor(0.7)

                Text(snap.weekdayName.uppercased())
                    .font(.system(size: 9, weight: .heavy))
                    .foregroundColor(.white)
                    .padding(.horizontal, 8)
                    .padding(.vertical, 2)
                    .background(crimsonMain)
                    .clipShape(Capsule())

                Spacer(minLength: 2)

                Text("ÂL \(lunarShort) • \(snap.dayCanChi)")
                    .font(.system(size: 10.5, weight: .bold))
                    .foregroundColor(inkDark)
                    .lineLimit(1)

                Text(snap.holiday.isEmpty ? (snap.isHoangDao ? "✦ HOÀNG ĐẠO" : "✦ TỊNH NHẬT") : "✦ \(snap.holiday)")
                    .font(.system(size: 9, weight: .heavy))
                    .foregroundColor(snap.isHoangDao ? jadeGreen : crimsonMain)
                    .lineLimit(1)
            }
            .padding(.horizontal, 8)
            .padding(.vertical, 6)
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(creamPaper)
        }
        .overlay(RoundedRectangle(cornerRadius: 18).stroke(crimsonMain, lineWidth: 2))
    }

    private var mediumHomeView: some View {
        VStack(spacing: 0) {
            HStack {
                Text("✦ LỊCH VIỆT & GIA LỄ")
                    .font(.system(size: 11, weight: .heavy))
                    .foregroundColor(Color(red: 1.0, green: 0.95, blue: 0.78))
                Spacer()
                Text("Tháng \(snap.solarMonth) / \(snap.solarYear)")
                    .font(.system(size: 11, weight: .bold))
                    .foregroundColor(Color(red: 0.99, green: 0.90, blue: 0.54))
            }
            .padding(.horizontal, 14)
            .padding(.vertical, 7)
            .background(LinearGradient(colors: [crimsonDark, crimsonMain, crimsonDark], startPoint: .leading, endPoint: .trailing))

            Rectangle().fill(goldBorder).frame(height: 2)

            HStack(spacing: 12) {
                VStack(spacing: 3) {
                    Text("\(snap.solarDay)")
                        .font(.system(size: 46, weight: .bold, design: .serif))
                        .foregroundColor(crimsonMain)
                    Text(snap.weekdayName.uppercased())
                        .font(.system(size: 9.5, weight: .heavy))
                        .foregroundColor(.white)
                        .padding(.horizontal, 9)
                        .padding(.vertical, 3)
                        .background(crimsonMain)
                        .clipShape(Capsule())
                }
                .frame(minWidth: 88)

                Rectangle().fill(goldBorder.opacity(0.65)).frame(width: 1).padding(.vertical, 6)

                VStack(alignment: .leading, spacing: 3.5) {
                    Text("Âm lịch: \(lunarShort)")
                        .font(.system(size: 18, weight: .bold, design: .serif))
                        .foregroundColor(crimsonMain)
                    Text("Ngày \(snap.dayCanChi) • Năm \(snap.yearCanChi)")
                        .font(.system(size: 11, weight: .semibold))
                        .foregroundColor(inkDark)
                        .lineLimit(1)
                    Text("Hỷ Thần: \(snap.hyThan) • Tài: \(snap.taiThan)")
                        .font(.system(size: 10.5, weight: .medium))
                        .foregroundColor(inkDark.opacity(0.85))
                        .lineLimit(1)
                    Text(snap.holiday.isEmpty ? (snap.isHoangDao ? "✦ HOÀNG ĐẠO (\(snap.starName))" : "✦ TỊNH NHẬT (\(snap.starName))") : "✦ \(snap.holiday)")
                        .font(.system(size: 9.5, weight: .heavy))
                        .foregroundColor(.white)
                        .padding(.horizontal, 8)
                        .padding(.vertical, 2.5)
                        .background(snap.isHoangDao ? jadeGreen : crimsonMain)
                        .clipShape(Capsule())
                        .lineLimit(1)
                }
                Spacer(minLength: 0)
            }
            .padding(.horizontal, 14)
            .padding(.vertical, 8)
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(creamPaper)
        }
        .overlay(RoundedRectangle(cornerRadius: 20).stroke(crimsonMain, lineWidth: 2))
    }

    private var largeMonthView: some View {
        let columns = Array(repeating: GridItem(.flexible(), spacing: 3), count: 7)
        let headers = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"]

        return VStack(spacing: 0) {
            HStack {
                VStack(alignment: .leading, spacing: 1) {
                    Text("THÁNG \(snap.solarMonth) / \(snap.solarYear)")
                        .font(.system(size: 13, weight: .heavy, design: .serif))
                        .foregroundColor(Color(red: 1.0, green: 0.95, blue: 0.78))
                    Text("Hôm nay: \(lunarShort) ÂL • Ngày \(snap.dayCanChi)")
                        .font(.system(size: 10, weight: .semibold))
                        .foregroundColor(Color(red: 0.99, green: 0.90, blue: 0.54))
                }
                Spacer()
                Text(snap.isHoangDao ? "HOÀNG ĐẠO" : "TỊNH NHẬT")
                    .font(.system(size: 9.5, weight: .heavy))
                    .foregroundColor(crimsonDark)
                    .padding(.horizontal, 8)
                    .padding(.vertical, 3)
                    .background(Color(red: 0.99, green: 0.90, blue: 0.54))
                    .clipShape(Capsule())
            }
            .padding(.horizontal, 12)
            .padding(.vertical, 8)
            .background(LinearGradient(colors: [crimsonDark, crimsonMain, crimsonDark], startPoint: .leading, endPoint: .trailing))

            Rectangle().fill(goldBorder).frame(height: 2)

            VStack(spacing: 4) {
                LazyVGrid(columns: columns, spacing: 2) {
                    ForEach(headers, id: \.self) { h in
                        Text(h)
                            .font(.system(size: 10, weight: .heavy))
                            .foregroundColor(h == "CN" ? Color.red : crimsonMain)
                    }
                }
                .padding(.top, 6)

                LazyVGrid(columns: columns, spacing: 3) {
                    ForEach(entry.monthCells) { cell in
                        if let sd = cell.solarDay {
                            VStack(spacing: 0) {
                                Text("\(sd)")
                                    .font(.system(size: 12.5, weight: cell.isToday ? .heavy : .bold))
                                    .foregroundColor(cell.isToday ? .white : (cell.isSunday ? .red : inkDark))
                                Text(cell.lunarLabel)
                                    .font(.system(size: 8.5, weight: cell.isSpecialLunar ? .heavy : .medium))
                                    .foregroundColor(cell.isToday ? Color(red: 0.99, green: 0.90, blue: 0.54) : (cell.isSpecialLunar ? crimsonMain : inkDark.opacity(0.65)))
                            }
                            .frame(maxWidth: .infinity)
                            .padding(.vertical, 3)
                            .background(
                                RoundedRectangle(cornerRadius: 6)
                                    .fill(cell.isToday ? crimsonMain : (cell.isSpecialLunar ? Color(red: 0.99, green: 0.94, blue: 0.78) : Color.white.opacity(0.65)))
                            )
                        } else {
                            Color.clear.frame(height: 28)
                        }
                    }
                }

                Spacer(minLength: 2)

                HStack {
                    Text("✦ Hỷ Thần: \(snap.hyThan)")
                    Spacer()
                    Text("✦ Tài Thần: \(snap.taiThan)")
                }
                .font(.system(size: 10, weight: .bold))
                .foregroundColor(crimsonMain)
                .padding(.horizontal, 4)
                .padding(.bottom, 6)
            }
            .padding(.horizontal, 10)
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(creamPaper)
        }
        .overlay(RoundedRectangle(cornerRadius: 20).stroke(crimsonMain, lineWidth: 2))
    }
}

// MARK: - WIDGET 2: ĐẾM NGƯỢC TẾT & LỄ LỚN + HƯỚNG XUẤT HÀNH (Home & Lock Screen)
struct LichVietCountdownWidgetView: View {
    @Environment(\.widgetFamily) private var family
    let entry: LichVietEntry

    private var holiday: UpcomingHolidayInfo { entry.nextHoliday }
    private var snap: LunarSnapshot { entry.snap }

    var body: some View {
        switch family {
        case .accessoryInline:
            Text("Còn \(holiday.daysLeft) ngày tới \(holiday.title)")

        case .accessoryRectangular:
            VStack(alignment: .leading, spacing: 2) {
                Text("⏳ CÒN \(holiday.daysLeft) NGÀY")
                    .font(.system(size: 12.5, weight: .heavy, design: .serif))
                Text(holiday.title)
                    .font(.system(size: 11, weight: .bold))
                    .lineLimit(1)
                Text("\(holiday.lunarDesc) • \(holiday.solarDateText)")
                    .font(.system(size: 10, weight: .medium))
                    .opacity(0.85)
                    .lineLimit(1)
            }

        case .systemMedium:
            HStack(spacing: 12) {
                VStack(spacing: 2) {
                    Text("CÒN")
                        .font(.system(size: 10, weight: .heavy))
                        .foregroundColor(Color(red: 0.99, green: 0.90, blue: 0.54))
                    Text("\(holiday.daysLeft)")
                        .font(.system(size: 46, weight: .heavy, design: .serif))
                        .foregroundColor(Color(red: 1.0, green: 0.95, blue: 0.78))
                    Text("NGÀY")
                        .font(.system(size: 10, weight: .heavy))
                        .foregroundColor(Color(red: 0.99, green: 0.90, blue: 0.54))
                }
                .frame(minWidth: 92)
                .padding(.vertical, 10)
                .background(Color.black.opacity(0.22))
                .clipShape(RoundedRectangle(cornerRadius: 14))

                VStack(alignment: .leading, spacing: 4) {
                    Text("✦ SỰ KIỆN LỚN SẮP TỚI")
                        .font(.system(size: 9.5, weight: .heavy))
                        .foregroundColor(Color(red: 0.99, green: 0.90, blue: 0.54))
                    Text(holiday.title)
                        .font(.system(size: 17, weight: .bold, design: .serif))
                        .foregroundColor(.white)
                        .lineLimit(2)
                    Text("\(holiday.lunarDesc) • DL \(holiday.solarDateText)")
                        .font(.system(size: 11, weight: .semibold))
                        .foregroundColor(Color(red: 1.0, green: 0.95, blue: 0.78))
                        .lineLimit(1)
                    Text("Xuất hành: Hỷ \(snap.hyThan) • Tài \(snap.taiThan)")
                        .font(.system(size: 10, weight: .bold))
                        .foregroundColor(crimsonDark)
                        .padding(.horizontal, 8)
                        .padding(.vertical, 3)
                        .background(Color(red: 0.99, green: 0.90, blue: 0.54))
                        .clipShape(Capsule())
                        .lineLimit(1)
                }
                Spacer(minLength: 0)
            }
            .padding(12)
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(LinearGradient(colors: [crimsonDark, crimsonMain, crimsonDark], startPoint: .topLeading, endPoint: .bottomTrailing))
            .overlay(RoundedRectangle(cornerRadius: 20).stroke(goldBorder, lineWidth: 2))

        default:
            VStack(spacing: 4) {
                Text("✦ ĐẾM NGƯỢC ✦")
                    .font(.system(size: 9.5, weight: .heavy))
                    .foregroundColor(Color(red: 0.99, green: 0.90, blue: 0.54))
                Text("\(holiday.daysLeft)")
                    .font(.system(size: 44, weight: .heavy, design: .serif))
                    .foregroundColor(Color(red: 1.0, green: 0.95, blue: 0.78))
                Text("NGÀY NỮA")
                    .font(.system(size: 9.5, weight: .heavy))
                    .foregroundColor(Color(red: 0.99, green: 0.90, blue: 0.54))
                Text(holiday.title)
                    .font(.system(size: 12, weight: .bold, design: .serif))
                    .foregroundColor(.white)
                    .multilineTextAlignment(.center)
                    .lineLimit(2)
                Text(holiday.solarDateText)
                    .font(.system(size: 9.5, weight: .semibold))
                    .foregroundColor(Color(red: 1.0, green: 0.95, blue: 0.78).opacity(0.85))
            }
            .padding(10)
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(LinearGradient(colors: [crimsonDark, crimsonMain], startPoint: .top, endPoint: .bottom))
            .overlay(RoundedRectangle(cornerRadius: 18).stroke(goldBorder, lineWidth: 2))
        }
    }
}

extension WidgetConfiguration {
    func disableContentMarginsIfAvailable() -> some WidgetConfiguration {
        if #available(iOS 17.0, *) {
            return self.contentMarginsDisabled()
        } else {
            return self
        }
    }
}

struct LichVietCalendarWidget: Widget {
    let kind: String = "LichVietCalendarWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: LichVietProvider()) { entry in
            if #available(iOS 17.0, *) {
                LichVietWidgetEntryView(entry: entry)
                    .containerBackground(creamPaper, for: .widget)
            } else {
                LichVietWidgetEntryView(entry: entry)
            }
        }
        .configurationDisplayName("Lịch Ngày & Lịch Tháng")
        .description("Tờ Lịch Ngày (2×2, 4×2), Lịch Tháng Âm Dương (4×4) & Màn Hình Khóa.")
        .supportedFamilies([
            .systemSmall,
            .systemMedium,
            .systemLarge,
            .accessoryCircular,
            .accessoryRectangular,
            .accessoryInline
        ])
        .disableContentMarginsIfAvailable()
    }
}

struct LichVietCountdownWidget: Widget {
    let kind: String = "LichVietCountdownWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: LichVietProvider()) { entry in
            if #available(iOS 17.0, *) {
                LichVietCountdownWidgetView(entry: entry)
                    .containerBackground(crimsonDark, for: .widget)
            } else {
                LichVietCountdownWidgetView(entry: entry)
            }
        }
        .configurationDisplayName("Đếm Ngược Tết & Lễ Lớn")
        .description("Đếm ngược tự động Ông Công Ông Táo, Tết Nguyên Đán & hướng xuất hành hôm nay.")
        .supportedFamilies([
            .systemSmall,
            .systemMedium,
            .accessoryRectangular,
            .accessoryInline
        ])
        .disableContentMarginsIfAvailable()
    }
}

@main
struct LichVietWidgetBundle: WidgetBundle {
    var body: some Widget {
        LichVietCalendarWidget()
        LichVietCountdownWidget()
    }
}
