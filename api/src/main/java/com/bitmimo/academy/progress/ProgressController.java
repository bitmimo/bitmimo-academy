package com.bitmimo.academy.progress;

import com.bitmimo.academy.catalog.CatalogService;
import java.time.Instant;
import java.util.List;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

@Controller
public class ProgressController {

    private final CatalogService catalog;
    private final ProgressEventPublisher publisher;
    private final ProgressProjection projection;

    public ProgressController(CatalogService catalog, ProgressEventPublisher publisher, ProgressProjection projection) {
        this.catalog = catalog;
        this.publisher = publisher;
        this.projection = projection;
    }

    @QueryMapping
    public List<CourseProgress> progress(@Argument String learnerId) {
        return projection.progressFor(learnerId);
    }

    @MutationMapping
    public AnswerResult submitAnswer(@Argument SubmitAnswerInput input) {
        boolean correct = catalog.isCorrect(input.courseId(), input.lessonIndex(), input.choice());
        if (correct) {
            publisher.publish(new LessonCompletedEvent(
                    input.learnerId(), input.courseId(), input.lessonIndex(), Instant.now()));
        }
        return new AnswerResult(correct, input.courseId(), input.lessonIndex());
    }
}
