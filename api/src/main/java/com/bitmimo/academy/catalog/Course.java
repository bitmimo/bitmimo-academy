package com.bitmimo.academy.catalog;

import java.util.List;

public record Course(
        String id,
        String name,
        String mono,
        String usage,
        String description,
        List<Lesson> lessons) {

    public Lesson lesson(int index) {
        if (index < 0 || index >= lessons.size()) {
            throw new IllegalArgumentException("Course " + id + " has no lesson " + index);
        }
        return lessons.get(index);
    }
}
