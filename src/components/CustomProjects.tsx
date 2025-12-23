"use client";

import { Column, Row, Heading, Text, SmartLink, Icon, Button } from "@once-ui-system/core";
import { projects, Project } from "@/resources/projects";
import styles from "./CustomProjects.module.scss";
import Image from "next/image";

interface CustomProjectsProps {
    limit?: number;
    showMoreButton?: boolean;
}

export function CustomProjects({ limit, showMoreButton = false }: CustomProjectsProps) {
    const displayedProjects = limit ? projects.slice(0, limit) : projects;

    return (
        <Column fillWidth gap="xl">
            {displayedProjects.map((project, index) => (
                <ProjectCard key={index} project={project} />
            ))}

            {showMoreButton && limit && projects.length > limit && (
                <Row fillWidth horizontal="center" paddingY="l">
                    <Button
                        href="/work"
                        variant="secondary"
                        size="l"
                        arrowIcon
                    >
                        Show More Projects
                    </Button>
                </Row>
            )}
        </Column>
    );
}

function ProjectCard({ project }: { project: Project }) {
    return (
        <Column fillWidth gap="m" className={styles.projectCard}>
            {/* Header Row with Title and Links */}
            <Row
                fillWidth
                horizontal="between"
                vertical="center"
                paddingX="s"
                className={styles.headerRow}
            >
                <Column gap="4">
                    <Row gap="8" vertical="center">
                        <Text variant="body-default-m" weight="strong">
                            {project.title}
                        </Text>
                        {project.isWorking && (
                            <div className={styles.workingDot} title="Currently working on" />
                        )}
                    </Row>
                    <Text variant="body-default-xs" onBackground="neutral-weak">
                        {project.description.length > 60
                            ? project.description.substring(0, 60) + "..."
                            : project.description}
                    </Text>
                </Column>
                <Row gap="16">
                    {project.github && project.github !== '#' && (
                        <SmartLink href={project.github} style={{ display: "flex", alignItems: "center" }}>
                            <Icon name="github" size="s" onBackground="neutral-weak" />
                        </SmartLink>
                    )}
                    {project.live && project.live !== '#' && (
                        <SmartLink href={project.live} style={{ display: "flex", alignItems: "center" }}>
                            <Icon name="arrowUpRightFromSquare" size="s" onBackground="neutral-weak" />
                        </SmartLink>
                    )}
                </Row>
            </Row>

            {/* Project Image */}
            <div className={styles.imageContainer}>
                <div className={styles.imageWrapper}>
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        style={{ objectFit: "cover" }}
                        sizes="(max-width: 960px) 100vw, 960px"
                    />
                </div>
            </div>

            {/* Project Details */}
            <Column paddingX="s" paddingTop="12" gap="m">
                {/* Title with colored dot */}
                <Row gap="8" vertical="center">
                    <Heading as="h2" variant="heading-strong-l">
                        {project.title}
                    </Heading>
                    <div className={styles.statusDot} />
                </Row>

                {/* Description */}
                <Text variant="body-default-s" onBackground="neutral-medium">
                    {project.description}
                </Text>

                {/* Tech Stack Pills */}
                {project.technologies && project.technologies.length > 0 && (
                    <Row gap="8" wrap style={{ marginTop: "4px" }}>
                        {project.technologies.map((tech, index) => (
                            <div key={index} className={styles.techTag}>
                                <img
                                    src={`https://cdn.simpleicons.org/${tech.icon}`}
                                    alt={tech.name}
                                    className={styles.techIcon}
                                />
                                <span>{tech.name}</span>
                            </div>
                        ))}
                    </Row>
                )}

                {/* Action Links */}
                <Row gap="24" wrap horizontal="end" style={{ marginTop: "8px" }}>
                    {project.github && project.github !== '#' && (
                        <SmartLink
                            suffixIcon="github"
                            style={{ margin: "0", width: "fit-content" }}
                            href={project.github}
                        >
                            <Text variant="body-default-s">View Code</Text>
                        </SmartLink>
                    )}
                    {project.live && project.live !== '#' && (
                        <SmartLink
                            suffixIcon="arrowUpRightFromSquare"
                            style={{ margin: "0", width: "fit-content" }}
                            href={project.live}
                        >
                            <Text variant="body-default-s">Live Demo</Text>
                        </SmartLink>
                    )}
                </Row>
            </Column>
        </Column>
    );
}
