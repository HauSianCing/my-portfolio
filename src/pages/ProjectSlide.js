import { Carousel } from "@mantine/carousel";
import { useMediaQuery } from "@mantine/hooks";
import { Badge, Button, Card, Group, Image, Text, Title, useMantineTheme, rem } from "@mantine/core";
import empRegImg from "../assets/emp_reg.webp";
import quizImg from "../assets/quiz.webp";
import weatherImg from "../assets/weather.webp";
import cingKitchenImg from "../assets/cing-kitchen.webp";

// Edit this list to add, remove or reword projects.
// `demo` and `code` are both optional: a button only appears when the link is set.
const PROJECTS = [
    {
        title: "Employee Registration System",
        image: empRegImg,
        description:
            "Employee management app with login, register/edit/deactivate, search, bulk registration from Excel, and search results exported to Excel or PDF. Supports switching languages.",
        tech: ["PHP", "Laravel", "MySQL"],
        code: "https://github.com/HauSianCing/sample-project-laravel",
    },
    {
        title: "Quiz App",
        image: quizImg,
        description: "A multiple-choice quiz game that keeps score as you play.",
        tech: ["React"],
        demo: "https://quiz-app-sample-hsc.vercel.app/",
    },
    {
        title: "Weather App",
        image: weatherImg,
        description: "Search any city by name and see its current weather.",
        tech: ["React"],
        demo: "https://weather-app-hsc.vercel.app/",
    },
    {
        title: "Cing's Kitchen",
        image: cingKitchenImg,
        description: "Recipe finder with search, cuisine filters (Italian, American, Thai, Japanese) and vegetarian picks.",
        tech: [], // TODO: add the tech you used, e.g. "React", "Vite"
        demo: "https://cing-kitchen.vercel.app/",
    },
];

function ProjectCard({ title, image, description, tech, demo, code }) {
    return (
        <Card shadow="md" radius="md" withBorder h="100%" style={{ display: "flex", flexDirection: "column" }}>
            <Card.Section>
                <Image src={image} alt={`Screenshot of ${title}`} height={200} fit="cover" />
            </Card.Section>

            <Title order={3} size="h4" mt="md">
                {title}
            </Title>

            <Text size="sm" color="dimmed" mt="xs" style={{ flexGrow: 1 }}>
                {description}
            </Text>

            {tech.length > 0 && (
                <Group spacing={6} mt="md">
                    {tech.map((t) => (
                        <Badge key={t} color="violet" variant="light">
                            {t}
                        </Badge>
                    ))}
                </Group>
            )}

            <Group spacing="sm" mt="md">
                {demo && (
                    <Button component="a" href={demo} target="_blank" rel="noopener noreferrer" color="violet" radius="xl">
                        Live demo
                    </Button>
                )}
                {code && (
                    <Button component="a" href={code} target="_blank" rel="noopener noreferrer" variant="outline" color="violet" radius="xl">
                        Code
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
                <Carousel.Slide key={project.title}>
                    <ProjectCard {...project} />
                </Carousel.Slide>
            ))}
        </Carousel>
    );
}
