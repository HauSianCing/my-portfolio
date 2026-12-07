// Page content in English (en) and Japanese (ja).
// Experience comes from the skill sheet (技術経歴書). Client names are kept generic and
// internal project codenames are left out, because this site is public.

export const EMAIL = "hausian.cingcing@gmail.com";

export const ROLE = { en: "Software Engineer", ja: "ソフトウェアエンジニア" };

export const EMPLOYER = { en: "IT services company, Japan", ja: "国内IT企業" };

export const CAREER_START = "2023-07";

export const BIO = {
    en: [
        "I'm a software engineer in Japan. Since July 2023 I've worked on 10 client projects at an IT services company, for a major Japanese beverage manufacturer, retailers and a government reporting system, covering design, development, testing and operations.",
        "My work spans Java (Spring) and AngularJS business systems, warehouse management, a SharePoint Online migration with Power Automate, low-code screens in BizForecast and, most recently, upgrading AWS Glue jobs from Glue 2.0 to 5.1. I started on an offshore development team in Myanmar and now work with teams in Japan.",
        "Outside work I build web apps with React and Laravel, I'm learning AI-assisted development with Claude, and I'm studying Japanese for JLPT N2.",
    ],
    ja: [
        "日本で働くソフトウェアエンジニアです。2023年7月から国内IT企業で、大手飲料メーカー、小売業、官公庁向けシステムなど10件の案件に携わり、設計・開発・テスト・運用を担当してきました。",
        "Java（Spring）・AngularJSの業務システムや倉庫管理システム、Power Automateを使ったSharePoint Online移行、BizForecastによるローコード画面開発、直近ではAWS GlueジョブのGlue 2.0から5.1へのバージョンアップを担当しました。ミャンマーのオフショア開発チームでキャリアを始め、現在は日本のチームで働いています。",
        "業務外ではReactやLaravelでWebアプリを制作しているほか、Claudeを使ったAI活用開発を学び、JLPT N2に向けて日本語を勉強しています。",
    ],
};

export const SKILL_GROUPS = [
    {
        label: { en: "Languages", ja: "言語" },
        items: ["Java", "JavaScript", "Python", "C#.NET", "PHP", "SQL", "PowerShell", "Shell / Batch"],
    },
    {
        label: { en: "Frameworks", ja: "フレームワーク" },
        items: ["Spring", "AngularJS", "React", "Laravel"],
    },
    {
        label: { en: "Databases", ja: "データベース" },
        items: ["PostgreSQL", "MySQL", "Oracle", "SQL Server"],
    },
    {
        label: { en: "Cloud & platforms", ja: "クラウド・プラットフォーム" },
        items: ["AWS Glue", "Amazon S3", "SharePoint Online", "Power Automate", "BizForecast"],
    },
    {
        label: { en: "Tools", ja: "ツール" },
        items: ["GitLab", "Git", "TortoiseSVN", "Eclipse", "Visual Studio", "ShareGate", "A5:SQL"],
    },
    {
        label: { en: "Certifications", ja: "資格" },
        items: [
            { en: "ITPEC Fundamental IT Engineer (FE)", ja: "ITPEC 基本情報技術者試験相当（FE）" },
            { en: "JLPT N3", ja: "日本語能力試験 N3" },
        ],
    },
];

const BEVERAGE = { en: "Major Japanese beverage manufacturer", ja: "大手飲料メーカー" };
const RETAIL = { en: "Retail company", ja: "小売業" };
const JAPAN = { en: "Japan", ja: "日本" };
const MYANMAR = { en: "Myanmar", ja: "ミャンマー" };

// Newest first. `phases` keys match STRINGS.phases; dates are "YYYY-MM".
export const EXPERIENCE = [
    {
        id: "glue-upgrade",
        start: "2026-11",
        end: "2026-11",
        title: { en: "AWS Glue version upgrade", ja: "AWS Glue バージョンアップ対応" },
        client: BEVERAGE,
        location: JAPAN,
        team: { en: "2 people", ja: "2名" },
        phases: ["ops"],
        tech: ["AWS Glue", "Amazon S3", "Oracle"],
        tasks: {
            en: [
                "Upgraded AWS Glue jobs for three systems from Glue 2.0 to 5.1",
                "Ran the upgraded jobs and checked their output to Amazon S3",
                "Compared record counts and data before and after the upgrade",
                "Checked operation after the change and investigated issues",
            ],
            ja: [
                "3システムのAWS GlueジョブをGlue 2.0から5.1へバージョンアップ",
                "バージョンアップ後のジョブ実行とS3へのデータ出力を確認",
                "バージョンアップ前後のデータ件数・内容を比較検証",
                "対応後の稼働確認と不具合調査",
            ],
        },
    },
    {
        id: "bizforecast-screens",
        start: "2026-07",
        end: "2026-10",
        title: { en: "New screens on BizForecast (low-code)", ja: "BizForecast 新規画面開発（ローコード）" },
        client: BEVERAGE,
        location: JAPAN,
        team: { en: "3 people", ja: "3名" },
        phases: ["design", "dev", "unit", "integration"],
        tech: ["BizForecast", "PostgreSQL", "A5:SQL", "TortoiseSVN"],
        tasks: {
            en: [
                "Created the project schedule (WBS)",
                "Wrote design documents for the new screens",
                "Built the screen features",
                "Wrote and ran unit and integration test specifications",
                "Fixed defects",
            ],
            ja: [
                "スケジュール（WBS）作成",
                "新規画面の設計書作成",
                "画面機能の開発",
                "単体・結合テスト仕様書の作成と実施",
                "不具合修正",
            ],
        },
    },
    {
        id: "sharepoint-migration",
        start: "2025-08",
        end: "2026-06",
        title: { en: "Migration to SharePoint Online", ja: "SharePoint Online 移行" },
        client: BEVERAGE,
        location: JAPAN,
        team: { en: "3 people", ja: "3名" },
        phases: ["dev", "unit", "integration"],
        tech: ["SharePoint Online", "Power Automate", "ShareGate", "PnP PowerShell", "JavaScript"],
        tasks: {
            en: [
                "Migrated data and sites from the on-premises environment with ShareGate",
                "Built Power Automate workflows",
                "Built SharePoint sites and managed lists",
                "Wrote screen definitions and unit test specifications; ran unit and integration tests",
                "Created and managed the go-live and overall schedules (WBS), and supported the team's effort tracking",
            ],
            ja: [
                "ShareGateによるオンプレミス環境からのデータ・サイト移行",
                "Power Automateワークフローの作成",
                "SharePointサイト構築・リスト管理",
                "画面定義書・単体テスト仕様書の作成、単体・結合テストの実施",
                "本番化・全体スケジュール（WBS）の作成と管理、メンバー工数管理のサポート",
            ],
        },
    },
    {
        id: "sales-promotion",
        start: "2025-06",
        end: "2025-07",
        title: { en: "Sales promotion management system", ja: "販促マネジメント強化開発（3ヶ月販売システム）" },
        client: BEVERAGE,
        location: JAPAN,
        team: { en: "3 people", ja: "3名" },
        phases: ["integration"],
        tech: ["PostgreSQL", "Tera Term"],
        tasks: {
            en: ["Ran integration tests as a tester"],
            ja: ["テスターとして結合テストを実施"],
        },
    },
    {
        id: "wms-maintenance",
        start: "2025-03",
        end: "2025-05",
        title: { en: "Warehouse management system maintenance", ja: "倉庫管理システム 保守・改修" },
        client: RETAIL,
        location: JAPAN,
        team: { en: "5 people", ja: "5名" },
        phases: ["dev"],
        tech: ["Java", "AngularJS", "MySQL", "Eclipse", "GitLab"],
        tasks: {
            en: ["Investigated and fixed bugs as a support member"],
            ja: ["サポートメンバーとして不具合の調査・修正"],
        },
    },
    {
        id: "screen-definitions",
        start: "2025-03",
        end: "2025-04",
        title: { en: "Screen definitions for a business system", ja: "業務システム 画面定義書作成" },
        location: JAPAN,
        team: { en: "4 people", ja: "4名" },
        phases: [],
        tech: [],
        tasks: {
            en: ["Wrote screen definition documents as a support member"],
            ja: ["サポートメンバーとして画面定義書を作成"],
        },
    },
    {
        id: "gov-reporting",
        start: "2024-10",
        end: "2025-03",
        title: {
            en: "Government electronic reporting system (energy and emissions)",
            ja: "官公庁向け電子報告システム（省エネ・温暖化対策）",
        },
        location: JAPAN,
        team: { en: "4 in Japan + 10 in Vietnam", ja: "日本4名＋ベトナム10名" },
        phases: ["dev", "unit", "integration"],
        tech: ["Java", "Spring", "JavaScript", "PostgreSQL", "GitLab"],
        tasks: {
            en: [
                "Implemented features; wrote unit test specifications and ran unit tests",
                "Investigated bugs and checked behavior",
                "Wrote and ran internal integration tests",
                "Reviewed the Vietnam team's code, unit test specifications and results",
            ],
            ja: [
                "実装、単体テスト仕様書の作成・実施",
                "バグ調査、動作確認",
                "内部結合テストの仕様書作成・実施",
                "ベトナム側の実装・単体テスト仕様書・結果のレビュー",
            ],
        },
    },
    {
        id: "cloud-wms-testing",
        start: "2024-08",
        end: "2024-10",
        title: { en: "Cloud warehouse management system testing", ja: "クラウド型倉庫管理システム テスト" },
        location: JAPAN,
        team: { en: "5 people", ja: "5名" },
        phases: ["integration"],
        tech: ["Java", "HeidiSQL", "Eclipse", "GitLab"],
        tasks: {
            en: ["Wrote and ran internal integration tests"],
            ja: ["内部結合テストの仕様書作成・実施"],
        },
    },
    {
        id: "retail-core-system",
        start: "2024-01",
        end: "2024-08",
        title: { en: "Core warehouse system for retail", ja: "小売向け基幹システム（倉庫管理）" },
        client: RETAIL,
        location: MYANMAR,
        team: { en: "11 people", ja: "11名" },
        phases: ["dev", "unit", "integration"],
        tech: ["Java", "AngularJS", "Python", "MySQL", "GitLab"],
        tasks: {
            en: [
                "Built new screens and batch jobs",
                "Investigated and fixed bugs",
                "Wrote and ran unit and integration tests for screens and batches",
            ],
            ja: [
                "新規画面・バッチの作成",
                "バグ調査・修正",
                "画面・バッチの単体・結合テスト（仕様書作成・実施）",
            ],
        },
    },
    {
        id: "beverage-internal",
        start: "2023-07",
        end: "2023-12",
        title: { en: "In-house systems development and maintenance", ja: "社内システム 開発・保守" },
        client: BEVERAGE,
        location: MYANMAR,
        team: { en: "3 people", ja: "3名" },
        phases: ["dev", "unit", "integration"],
        tech: ["Java", "C#.NET", "Shell / Batch", "SQL Server", "Oracle", "MySQL", "PostgreSQL"],
        tasks: {
            en: [
                "Investigated and fixed bugs, with unit and integration tests",
                "Ran unit tests by launching batch jobs",
            ],
            ja: [
                "バグ調査・修正、単体・結合テスト（仕様書作成・実施）",
                "バッチ起動による単体テスト（仕様書作成・実施）",
            ],
        },
    },
];
