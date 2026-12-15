package com.bitmimo.academy.catalog;

import java.util.List;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.graphql.data.method.annotation.SchemaMapping;
import org.springframework.stereotype.Controller;

@Controller
public class CatalogController {

    private final CatalogService catalog;

    public CatalogController(CatalogService catalog) {
        this.catalog = catalog;
    }

    @QueryMapping
    public List<Course> courses() {
        return catalog.courses();
    }

    @QueryMapping
    public Course course(@Argument String id) {
        return catalog.course(id).orElse(null);
    }

    @QueryMapping
    public List<Career> careers() {
        return catalog.careers();
    }

    @QueryMapping
    public Career career(@Argument String id) {
        return catalog.career(id).orElse(null);
    }

    @SchemaMapping(typeName = "Course", field = "careers")
    public List<Career> careersForCourse(Course course) {
        return catalog.careersFor(course);
    }

    @SchemaMapping(typeName = "Career", field = "courses")
    public List<Course> coursesForCareer(Career career) {
        return catalog.coursesFor(career);
    }
}
