package com.bitmimo.academy.catalog;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.graphql.GraphQlTest;
import org.springframework.context.annotation.Import;
import org.springframework.graphql.test.tester.GraphQlTester;

@GraphQlTest(CatalogController.class)
@Import(CatalogService.class)
class CatalogControllerTest {

    @Autowired
    private GraphQlTester graphQl;

    @Test
    void listsCourses() {
        GraphQlTester.Response response = graphQl.document("{ courses { id name } }").execute();
        response.path("courses").entityList(Object.class).hasSize(10);
        response.path("courses[0].id").entity(String.class).isEqualTo("javascript");
    }

    @Test
    void careerResolvesItsCourses() {
        graphQl.document("{ career(id: \"frontend\") { title courses { id } } }")
                .execute()
                .path("career.courses[*].id").entityList(String.class)
                .containsExactly("javascript", "typescript", "htmlcss");
    }

    @Test
    void lessonsDoNotExposeAnswers() {
        graphQl.document("{ course(id: \"python\") { lessons { answer } } }")
                .execute()
                .errors().satisfy(errors -> assertThat(errors)
                        .anyMatch(error -> error.getMessage().contains("answer")));
    }
}
