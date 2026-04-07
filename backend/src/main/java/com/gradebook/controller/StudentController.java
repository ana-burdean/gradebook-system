package com.gradebook.controller;

import com.gradebook.model.Grade;
import com.gradebook.model.StudentReportCard;
import com.gradebook.service.GradeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    private final GradeService gradeService;

    public StudentController(GradeService gradeService) {
        this.gradeService = gradeService;
    }

    @GetMapping("/report/{studentId}")
    public ResponseEntity<StudentReportCard> getMyReport(@PathVariable Long studentId) {
        List<Grade> grades = gradeService.getGradesByStudent(studentId);
        double avg = gradeService.calculateAverage(grades);

        String result = (avg >= 5.0) ? "PASSED" : "FAILED";

        return ResponseEntity.ok(new StudentReportCard(grades, avg, result));
    }

    @GetMapping("/report/all")
    public ResponseEntity<List<Grade>> getAllGrades() {
        return ResponseEntity.ok(gradeService.getAllGrades());
    }
}