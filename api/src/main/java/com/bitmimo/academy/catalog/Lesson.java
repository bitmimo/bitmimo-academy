package com.bitmimo.academy.catalog;

import java.util.List;

/**
 * One lesson and its review question. {@code answer} is the index of the correct
 * option; it is not in the GraphQL schema, so it never leaves the server.
 */
public record Lesson(
        int index,
        String title,
        String body,
        String code,
        String question,
        List<String> options,
        int answer) {
}
