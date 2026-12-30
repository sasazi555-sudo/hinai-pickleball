window.HINAI_CLUB_CONFIG = {
  clubName: "比内ピックルボールクラブ",
  areaLabel: "秋田県大館市・比内エリア｜初心者歓迎",
  contactEmail: "hinai.pickleball@example.com",
  venueSummary: "比内エリア 体育館（室内シューズ必須）",
  feeSummary: "体験費：500円（税込）／パドル貸出無料",

  // Instagram連携設定
  instagram: {
    username: "hinai_pickleballclub",
    profileUrl: "https://www.instagram.com/hinai_pickleballclub?lqvp=dmd6NTVtYWM1MHFn",
    // 埋め込み表示したい投稿URL（最大3件推奨・空配列ならプロフィール誘導カードのみ表示）
    featuredPostUrls: [
      // "https://www.instagram.com/p/XXXXXXXXXXX/"
    ]
  },

  // 送信方法: "gas" | "google_form" | "mailto"
  submitMode: "mailto",

  // Google Apps Script (WebアプリURL) を使う場合
  gasWebhookUrl: "",

  // Googleフォームを使う場合（例: https://docs.google.com/forms/d/e/XXXX/formResponse）
  googleFormActionUrl: "",
  googleFormEntries: {
    eventId: "entry.100000001",
    name: "entry.100000002",
    furigana: "entry.100000003",
    email: "entry.100000004",
    phone: "entry.100000005",
    participants: "entry.100000006",
    experience: "entry.100000007",
    rental: "entry.100000008",
    notes: "entry.100000009"
  },

  // 体験会スケジュール（満席時は capacityReached: true）
  sessions: [
    {
      id: "2027-01-18-am",
      title: "第1回 初心者・初参加向け体験会",
      date: "2027年1月18日（月・祝）",
      time: "09:30 - 11:30",
      venue: "比内体育館 サブアリーナ",
      remaining: "残席 4名",
      capacityReached: false
    },
    {
      id: "2027-01-24-pm",
      title: "第2回 一般・経験者ミックス体験会",
      date: "2027年1月24日（日）",
      time: "13:30 - 15:30",
      venue: "比内体育館 メインコート",
      remaining: "残席 2名",
      capacityReached: false
    },
    {
      id: "2027-02-07-am",
      title: "第3回 ファミリー・シニア歓迎回",
      date: "2027年2月7日（日）",
      time: "10:00 - 12:00",
      venue: "比内体育館 サブアリーナ",
      remaining: "満席（キャンセル待ち可）",
      capacityReached: true
    }
  ]
};
