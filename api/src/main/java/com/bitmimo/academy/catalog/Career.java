package com.bitmimo.academy.catalog;

import java.util.List;

public record Career(
        String id,
        String title,
        String languages,
        String focus,
        List<String> courseIds,
        String otherLanguages) {
}
