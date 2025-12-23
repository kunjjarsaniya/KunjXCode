"use client";

import {
  AvatarGroup,
  Carousel,
  Column,
  Flex,
  Heading,
  Row,
  SmartLink,
  Text,
  Icon,
} from "@once-ui-system/core";
import styles from "./ProjectCard.module.scss";

interface TechStack {
  name: string;
  icon?: string;
}

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  images: string[];
  title: string;
  content: string;
  description: string;
  avatars: { src: string }[];
  link: string;
  techStack?: TechStack[];
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  images = [],
  title,
  content,
  description,
  avatars,
  link,
  techStack = [],
}) => {
  return (
    <Column fillWidth gap="m" className={styles.projectCard}>
      {/* Header Row with Title and Links */}
      <Row
        fillWidth
        horizontal="space-between"
        vertical="center"
        paddingX="s"
        className={styles.headerRow}
      >
        <Column gap="4">
          <Text variant="body-default-m" weight="strong">
            {title}
          </Text>
          <Text variant="body-default-xs" onBackground="neutral-weak">
            {description?.length > 60 ? description.substring(0, 60) + "..." : description}
          </Text>
        </Column>
        <Row gap="16">
          {link && (
            <SmartLink href={link} style={{ display: "flex", alignItems: "center" }}>
              <Icon name="link" size="s" onBackground="neutral-weak" />
            </SmartLink>
          )}
          <SmartLink href={href} style={{ display: "flex", alignItems: "center" }}>
            <Icon name="arrowRight" size="s" onBackground="neutral-weak" />
          </SmartLink>
        </Row>
      </Row>

      {/* Project Image */}
      <div className={styles.imageContainer}>
        <Carousel
          sizes="(max-width: 960px) 100vw, 960px"
          items={images.map((image) => ({
            slide: image,
            alt: title,
          }))}
        />
      </div>

      {/* Project Details */}
      <Column paddingX="s" paddingTop="12" gap="m">
        {/* Title with colored dot */}
        <Row gap="8" vertical="center">
          <Heading as="h2" variant="heading-strong-l">
            {title}
          </Heading>
          <div className={styles.statusDot} />
        </Row>

        {/* Description */}
        {description?.trim() && (
          <Text variant="body-default-s" onBackground="neutral-medium">
            {description}
          </Text>
        )}

        {/* Tech Stack Pills */}
        {techStack && techStack.length > 0 && (
          <Row gap="8" wrap style={{ marginTop: "4px" }}>
            {techStack.map((tech, index) => (
              <div key={index} className={styles.techTag}>
                {tech.icon && (
                  <img
                    src={`https://cdn.simpleicons.org/${tech.icon}`}
                    alt={tech.name}
                    className={styles.techIcon}
                  />
                )}
                <span>{tech.name}</span>
              </div>
            ))}
          </Row>
        )}

        {/* Action Links */}
        <Row gap="24" wrap horizontal="end" style={{ marginTop: "8px" }}>
          {content?.trim() && (
            <SmartLink
              suffixIcon="arrowRight"
              style={{ margin: "0", width: "fit-content" }}
              href={href}
            >
              <Text variant="body-default-s">Read case study</Text>
            </SmartLink>
          )}
          {link && (
            <SmartLink
              suffixIcon="arrowUpRightFromSquare"
              style={{ margin: "0", width: "fit-content" }}
              href={link}
            >
              <Text variant="body-default-s">View project</Text>
            </SmartLink>
          )}
        </Row>

        {/* Team Avatars */}
        {avatars?.length > 0 && (
          <AvatarGroup avatars={avatars} size="m" reverse />
        )}
      </Column>
    </Column>
  );
};
