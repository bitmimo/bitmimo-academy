package com.bitmimo.academy.progress;

import java.util.List;

public record CourseProgress(String courseId, List<Integer> completedLessons, int percent) {
}
