package com.bitmimo.academy.progress;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

/** Writes lesson-completed events to Kafka, keyed by learner so one learner's events stay in order. */
@Component
public class ProgressEventPublisher {

    private final KafkaTemplate<String, String> kafka;
    private final ObjectMapper json;
    private final String topic;

    public ProgressEventPublisher(
            KafkaTemplate<String, String> kafka,
            ObjectMapper json,
            @Value("${academy.topics.lesson-completed}") String topic) {
        this.kafka = kafka;
        this.json = json;
        this.topic = topic;
    }

    public void publish(LessonCompletedEvent event) {
        try {
            kafka.send(topic, event.learnerId(), json.writeValueAsString(event));
        } catch (JsonProcessingException e) {
            throw new IllegalStateException("Could not serialize " + event, e);
        }
    }
}
