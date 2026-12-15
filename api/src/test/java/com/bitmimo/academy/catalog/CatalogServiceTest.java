package com.bitmimo.academy.catalog;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;

class CatalogServiceTest {

    private final CatalogService catalog = new CatalogService();

    @Test
    void loadsTenCoursesAndTenCareers() {
        assertThat(catalog.courses()).hasSize(10);
        assertThat(catalog.careers()).hasSize(10);
    }

    @Test
    void everyCareerCourseExists() {
        catalog.careers().forEach(career -> assertThat(catalog.coursesFor(career)).isNotEmpty());
    }

    @Test
    void checksAnswers() {
        Lesson first = catalog.requireCourse("javascript").lesson(0);
        assertThat(catalog.isCorrect("javascript", 0, first.answer())).isTrue();
        assertThat(catalog.isCorrect("javascript", 0, first.answer() + 1)).isFalse();
    }

    @Test
    void rejectsUnknownLesson() {
        assertThatThrownBy(() -> catalog.isCorrect("javascript", 99, 0))
                .isInstanceOf(IllegalArgumentException.class);
    }
}
