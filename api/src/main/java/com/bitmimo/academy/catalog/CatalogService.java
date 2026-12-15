package com.bitmimo.academy.catalog;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.util.List;
import java.util.Optional;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

/**
 * Serves the course and career catalog from {@code catalog.json} on the classpath.
 * The catalog is read once at startup; moving it to a database later only changes
 * this class.
 */
@Service
public class CatalogService {

    record Catalog(List<Course> courses, List<Career> careers) {
    }

    private final Catalog catalog;

    public CatalogService() {
        this("catalog.json");
    }

    CatalogService(String resource) {
        ObjectMapper mapper = new ObjectMapper()
                .configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        try (InputStream in = new ClassPathResource(resource).getInputStream()) {
            this.catalog = mapper.readValue(in, Catalog.class);
        } catch (IOException e) {
            throw new UncheckedIOException("Could not read " + resource, e);
        }
    }

    public List<Course> courses() {
        return catalog.courses();
    }

    public Optional<Course> course(String id) {
        return catalog.courses().stream().filter(c -> c.id().equals(id)).findFirst();
    }

    public Course requireCourse(String id) {
        return course(id).orElseThrow(() -> new IllegalArgumentException("Unknown course: " + id));
    }

    public List<Career> careers() {
        return catalog.careers();
    }

    public Optional<Career> career(String id) {
        return catalog.careers().stream().filter(c -> c.id().equals(id)).findFirst();
    }

    public List<Course> coursesFor(Career career) {
        return career.courseIds().stream().map(this::requireCourse).toList();
    }

    public List<Career> careersFor(Course course) {
        return catalog.careers().stream().filter(c -> c.courseIds().contains(course.id())).toList();
    }

    public boolean isCorrect(String courseId, int lessonIndex, int choice) {
        return requireCourse(courseId).lesson(lessonIndex).answer() == choice;
    }
}
