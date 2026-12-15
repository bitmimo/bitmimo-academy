package com.bitmimo.academy.progress;

import com.bitmimo.academy.catalog.CatalogService;
import com.bitmimo.academy.catalog.Course;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentSkipListSet;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

/**
 * Builds each learner's progress by consuming lesson-completed events. On startup it
 * replays the topic from the beginning, so Kafka is the source of truth for now.
 */
@Component
public class ProgressProjection {

    private static final Logger log = LoggerFactory.getLogger(ProgressProjection.class);

    private final Map<String, Map<String, Set<Integer>>> completed = new ConcurrentHashMap<>();
    private final CatalogService catalog;
    private final ObjectMapper json;

    public ProgressProjection(CatalogService catalog, ObjectMapper json) {
        this.catalog = catalog;
        this.json = json;
    }

    @KafkaListener(topics = "${academy.topics.lesson-completed}", groupId = "${academy.progress.group-id}")
    public void on(String message) {
        try {
            apply(json.readValue(message, LessonCompletedEvent.class));
        } catch (IOException e) {
            log.warn("Skipping unreadable lesson-completed event: {}", message, e);
        }
    }

    void apply(LessonCompletedEvent event) {
        completed
                .computeIfAbsent(event.learnerId(), id -> new ConcurrentHashMap<>())
                .computeIfAbsent(event.courseId(), id -> new ConcurrentSkipListSet<>())
                .add(event.lessonIndex());
    }

    public List<CourseProgress> progressFor(String learnerId) {
        Map<String, Set<Integer>> byCourse = completed.getOrDefault(learnerId, Map.of());
        List<CourseProgress> result = new ArrayList<>();
        for (Course course : catalog.courses()) {
            Set<Integer> done = byCourse.get(course.id());
            if (done == null || done.isEmpty()) {
                continue;
            }
            int percent = Math.round(done.size() * 100f / course.lessons().size());
            result.add(new CourseProgress(course.id(), List.copyOf(done), percent));
        }
        return result;
    }
}
