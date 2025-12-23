"use client";

import { Column, Row, Heading, Text, Input, Button, Background } from "@once-ui-system/core";
import { opacity, SpacingToken } from "@once-ui-system/core";
import styles from "./ContactForm.module.scss";
import { newsletter, mailchimp } from "@/resources";
import { useForm, ValidationError } from "@formspree/react";

export const ContactForm: React.FC = () => {
    const [state, handleSubmit] = useForm("xaqwjjdo");

    if (newsletter.display === false) return null;

    // Success State
    if (state.succeeded) {
        return (
            <Column
                fillWidth
                padding="xl"
                radius="l"
                marginBottom="m"
                background="surface"
                border="neutral-alpha-weak"
                position="relative"
                overflow="hidden"
                horizontal="center"
                className={styles.contactCard}
            >
                {/* Background Effects */}
                <Background
                    top="0"
                    left="0"
                    position="absolute"
                    fillWidth
                    mask={{
                        x: mailchimp.effects.mask.x,
                        y: mailchimp.effects.mask.y,
                        radius: mailchimp.effects.mask.radius,
                        cursor: mailchimp.effects.mask.cursor,
                    }}
                    gradient={{
                        display: mailchimp.effects.gradient.display,
                        opacity: mailchimp.effects.gradient.opacity as opacity,
                        x: mailchimp.effects.gradient.x,
                        y: mailchimp.effects.gradient.y,
                        width: mailchimp.effects.gradient.width,
                        height: mailchimp.effects.gradient.height,
                        tilt: mailchimp.effects.gradient.tilt,
                        colorStart: mailchimp.effects.gradient.colorStart,
                        colorEnd: mailchimp.effects.gradient.colorEnd,
                    }}
                    dots={{
                        display: mailchimp.effects.dots.display,
                        opacity: mailchimp.effects.dots.opacity as opacity,
                        size: mailchimp.effects.dots.size as SpacingToken,
                        color: mailchimp.effects.dots.color,
                    }}
                />

                <Column
                    gap="l"
                    horizontal="center"
                    align="center"
                    paddingY="xl"
                    style={{ position: "relative", zIndex: 1 }}
                >
                    <div className={styles.successIcon}>✓</div>
                    <Heading variant="heading-strong-l" align="center">
                        Thanks for your message!
                    </Heading>
                    <Text variant="body-default-m" onBackground="neutral-weak" align="center">
                        I&apos;ll get back to you as soon as possible.
                    </Text>
                </Column>
            </Column>
        );
    }

    return (
        <Column
            fillWidth
            padding="xl"
            radius="l"
            marginBottom="m"
            background="surface"
            border="neutral-alpha-weak"
            position="relative"
            overflow="hidden"
            className={styles.contactCard}
        >
            {/* Background Effects */}
            <Background
                top="0"
                left="0"
                position="absolute"
                fillWidth
                mask={{
                    x: mailchimp.effects.mask.x,
                    y: mailchimp.effects.mask.y,
                    radius: mailchimp.effects.mask.radius,
                    cursor: mailchimp.effects.mask.cursor,
                }}
                gradient={{
                    display: mailchimp.effects.gradient.display,
                    opacity: mailchimp.effects.gradient.opacity as opacity,
                    x: mailchimp.effects.gradient.x,
                    y: mailchimp.effects.gradient.y,
                    width: mailchimp.effects.gradient.width,
                    height: mailchimp.effects.gradient.height,
                    tilt: mailchimp.effects.gradient.tilt,
                    colorStart: mailchimp.effects.gradient.colorStart,
                    colorEnd: mailchimp.effects.gradient.colorEnd,
                }}
                dots={{
                    display: mailchimp.effects.dots.display,
                    opacity: mailchimp.effects.dots.opacity as opacity,
                    size: mailchimp.effects.dots.size as SpacingToken,
                    color: mailchimp.effects.dots.color,
                }}
            />

            <Column gap="m" marginBottom="l" style={{ position: "relative", zIndex: 1 }}>
                <Heading variant="heading-strong-l">
                    Send me a message
                </Heading>
                <Text variant="body-default-m" onBackground="neutral-weak">
                    Fill out the form below and I will get back to you as soon as possible.
                </Text>
            </Column>

            <form onSubmit={handleSubmit} className={styles.form} style={{ position: "relative", zIndex: 1 }}>
                {/* Name and Phone Row */}
                <Row fillWidth gap="m" s={{ direction: "column" }}>
                    <Column fillWidth gap="8">
                        <Text variant="label-default-s" weight="strong">
                            Name <span className={styles.required}>*</span>
                        </Text>
                        <Input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Your full name"
                            required
                            className={styles.input}
                        />
                        <ValidationError prefix="Name" field="name" errors={state.errors} />
                    </Column>
                    <Column fillWidth gap="8">
                        <Text variant="label-default-s" weight="strong">
                            Phone <span className={styles.required}>*</span>
                        </Text>
                        <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="+91 xxxxx xxxxx"
                            required
                            className={styles.input}
                        />
                        <ValidationError prefix="Phone" field="phone" errors={state.errors} />
                    </Column>
                </Row>

                {/* Email Row */}
                <Column fillWidth gap="8" marginTop="m">
                    <Text variant="label-default-s" weight="strong">
                        Email <span className={styles.required}>*</span>
                    </Text>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your.email@example.com"
                        required
                        className={styles.input}
                    />
                    <ValidationError prefix="Email" field="email" errors={state.errors} />
                </Column>

                {/* Message Row */}
                <Column fillWidth gap="8" marginTop="m">
                    <Text variant="label-default-s" weight="strong">
                        Message <span className={styles.required}>*</span>
                    </Text>
                    <textarea
                        id="message"
                        name="message"
                        placeholder="Tell me about your project or just say hello..."
                        required
                        className={styles.textarea}
                        rows={5}
                    />
                    <ValidationError prefix="Message" field="message" errors={state.errors} />
                </Column>

                {/* Submit Button */}
                <Row marginTop="l">
                    <Button
                        type="submit"
                        variant="primary"
                        size="m"
                        prefixIcon="send"
                        disabled={state.submitting}
                    >
                        {state.submitting ? "Sending..." : "Send Message"}
                    </Button>
                </Row>
            </form>
        </Column>
    );
};
