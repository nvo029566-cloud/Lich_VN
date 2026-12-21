import WidgetKit
import SwiftUI

struct LichVietEntry: TimelineEntry {
    let date: Date
    let snap: LunarSnapshot
}

struct LichVietProvider: TimelineProvider {
    func placeholder(in context: Context) -> LichVietEntry {
        LichVietEntry(date: Date(), snap: LunarEngine.snapshot(for: Date()))
    }

    func getSnapshot(in context: Context, completion: @escaping (LichVietEntry) -> Void) {
        completion(LichVietEntry(date: Date(), snap: LunarEngine.snapshot(for: Date())))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<LichVietEntry>) -> Void) {
        var cal = Calendar(identifier: .gregorian)
        cal.timeZone = TimeZone(identifier: "Asia/Ho_Chi_Minh") ?? TimeZone(secondsFromGMT: 7 * 3600)!
        let now = Date()
        var entries: [LichVietEntry] = [
            LichVietEntry(date: now, snap: LunarEngine.snapshot(for: now))
        ]
        // Pre-schedule automatic midnight flips for the next 3 days
        let startOfToday = cal.startOfDay(for: now)
        for offset in 1...3 {
            if let nextMidnight = cal.date(byAdding: .day, value: offset, to: startOfToday)?.addingTimeInterval(5) {
                entries.append(LichVietEntry(date: nextMidnight, snap: LunarEngine.snapshot(for: nextMidnight)))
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
                HStack(spacing: 4) {
                    Text("✦ ÂM LỊCH \(lunarShort)")
                        .font(.system(size: 12, weight: .heavy, design: .serif))
                    Spacer()
                }
                Text("Ngày \(snap.dayCanChi) • \(snap.yearCanChi)")
                    .font(.system(size: 11, weight: .semibold))
                    .lineLimit(1)
                Text(snap.holiday.isEmpty ? (snap.isHoangDao ? "Hoàng Đạo (\(snap.starName))" : "Tịnh Nhật (\(snap.starName))") : snap.holiday)
                    .font(.system(size: 10.5, weight: .medium))
                    .opacity(0.85)
                    .lineLimit(1)
            }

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
        .overlay(
            RoundedRectangle(cornerRadius: 18)
                .stroke(crimsonMain, lineWidth: 2)
        )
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
            .background(
                LinearGradient(colors: [crimsonDark, crimsonMain, crimsonDark], startPoint: .leading, endPoint: .trailing)
            )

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

                Rectangle()
                    .fill(goldBorder.opacity(0.65))
                    .frame(width: 1)
                    .padding(.vertical, 6)

                VStack(alignment: .leading, spacing: 4) {
                    Text("Âm lịch: \(lunarShort)")
                        .font(.system(size: 19, weight: .bold, design: .serif))
                        .foregroundColor(crimsonMain)
                    Text("Ngày \(snap.dayCanChi) • Tháng \(snap.monthCanChi)")
                        .font(.system(size: 11.5, weight: .semibold))
                        .foregroundColor(inkDark)
                        .lineLimit(1)
                    Text("Năm \(snap.yearCanChi)")
                        .font(.system(size: 11.5, weight: .semibold))
                        .foregroundColor(inkDark.opacity(0.85))
                    Text(snap.holiday.isEmpty ? (snap.isHoangDao ? "✦ HOÀNG ĐẠO (\(snap.starName))" : "✦ TỊNH NHẬT (\(snap.starName))") : "✦ \(snap.holiday)")
                        .font(.system(size: 10, weight: .heavy))
                        .foregroundColor(.white)
                        .padding(.horizontal, 8)
                        .padding(.vertical, 3)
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
        .overlay(
            RoundedRectangle(cornerRadius: 20)
                .stroke(crimsonMain, lineWidth: 2)
        )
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
        .configurationDisplayName("Lịch Việt & Gia Lễ")
        .description("Xem nhanh Ngày Dương, Ngày Âm, Can Chi & Hoàng Đạo trên Màn Hình Chính và Màn Hình Khóa.")
        .supportedFamilies([
            .systemSmall,
            .systemMedium,
            .accessoryCircular,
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
    }
}
