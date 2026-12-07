import { Carousel } from "@mantine/carousel";
import { useMediaQuery } from "@mantine/hooks";
import { Badge, Button, Card, Group, Image, Text, Title, useMantineTheme, rem } from "@mantine/core";
import empRegImg from "../assets/emp_reg.webp";
import quizImg from "../assets/quiz.webp";
import weatherImg from "../assets/weather.webp";
import cingKitchenImg from "../assets/cing-kitchen.webp";
import { useLang } from "../i18n/LanguageContext";

// Edit this list to add, remove or reword projects.
// `demo` and `code` are both optional: a button only appears when the link is set.
const PROJECTS = [
    {
        id: "employee-registration",
        title: { en: "Employee Registration System", ja: "社員登録システム" },
        image: empRegImg,
        description: {
            en: "Employee management app with login, register/edit/deactivate, search, bulk registration from Excel, and search results exported to Excel or PDF. Supports switching languages.",
            ja: "ログイン、社員の登録・編集・無効化、検索、Excelからの一括登録、検索結果のExcel・PDF出力ができる社員管理アプリ。言語の切り替えに対応。",
        },
        tech: ["PHP", "Laravel", "MySQL"],
        code: "https://github.com/HauSianCing/sample-project-laravel",
    },
    {
        id: "quiz",
        title: { en: "Quiz App", ja: "クイズアプリ" },
        image: quizImg,
        description: {
            en: "A multiple-choice quiz game that keeps score as you play.",
            ja: "スコアを記録しながら遊べる、選択式のクイズゲーム。",
        },
        tech: ["React"],
        demo: "https://quiz-app-sample-hsc.vercel.app/",
    },
    {
        id: "weather",
        title: { en: "Weather App", ja: "天気アプリ" },
        image: weatherImg,
        description: {
            en: "Search any city by name and see its current weather.",
            ja: "都市名で検索して、現在の天気を確認できるアプリ。",
        },
        tech: ["React"],
        demo: "https://weather-app-hsc.vercel.app/",
    },
    {
        id: "cing-kitchen",
        title: { en: "Cing's Kitchen", ja: "Cing's Kitchen" },
        image: cingKitchenImg,
        description: {
            en: "Recipe finder with search, cuisine filters (Italian, American, Thai, Japanese) and vegetarian picks.",
            ja: "キーワード検索、料理ジャンル（イタリアン・アメリカン・タイ・和食）での絞り込み、ベジタリアン向けのおすすめがあるレシピ検索サイト。",
        },
        tech: [], // TODO: add the tech you used, e.g. "React", "Vite"
        demo: "https://cing-kitchen.vercel.app/",
    },
];

function ProjectCard({ title, image, description, tech, demo, code }) {
    const { t, pick } = useLang();
    const name = pick(title);

    return (
        <Card shadow="md" radius="md" withBorder h="100%" style={{ display: "flex", flexDirection: "column" }}>
            <Card.Section>
                <Image src={image} alt={`${t("projects.screenshotOf")} ${name}`} height={200} fit="cover" />
            </Card.Section>

            <Title order={3} size="h4" mt="md">
                {name}
            </Title>

            <Text size="sm" color="dimmed" mt="xs" style={{ flexGrow: 1 }}>
                {pick(description)}
            </Text>

            {tech.length > 0 && (
                <Group spacing={6} mt="md">
                    {tech.map((item) => (
                        <Badge key={item} color="violet" variant="light">
                            {item}
                        </Badge>
                    ))}
                </Group>
            )}

            <Group spacing="sm" mt="md">
                {demo && (
                    <Button component="a" href={demo} target="_blank" rel="noopener noreferrer" color="violet" radius="xl">
                        {t("projects.demo")}
                    </Button>
                )}
                {code && (
                    <Button component="a" href={code} target="_blank" rel="noopener noreferrer" variant="outline" color="violet" radius="xl">
                        {t("projects.code")}
                    </Button>
                )}
            </Group>
        </Card>
    );
}

export function ProjectSlide() {
    const theme = useMantineTheme();
    const mobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);

    return (
        <Carousel
            slideSize="50%"
            breakpoints={[{ maxWidth: "sm", slideSize: "100%", slideGap: rem(2) }]}
            slideGap="xl"
            align="start"
            slidesToScroll={mobile ? 1 : 2}
            withIndicators
            styles={{ indicators: { bottom: rem(-28) } }}
        >
            {PROJECTS.map((project) => (
                <Carousel.Slide key={project.id}>
                    <ProjectCard {...project} />
                </Carousel.Slide>
            ))}
        </Carousel>
    );
}
