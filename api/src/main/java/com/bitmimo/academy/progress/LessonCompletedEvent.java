package com.bitmimo.academy.progress;

import java.time.Instant;

/** Published to Kafka each time a learner answers a lesson's question correctly. */
public record LessonCompletedEvent(String learnerId, String courseId, int lessonIndex, Instant completedAt) {
}
