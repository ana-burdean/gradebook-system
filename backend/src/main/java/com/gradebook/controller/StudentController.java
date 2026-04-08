package com.gradebook.controller;

import com.gradebook.model.Grade;
import com.gradebook.model.StudentReportCard;
import com.gradebook.model.User;
import com.gradebook.service.GradeService;
import com.gradebook.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    private final GradeService gradeService;
    private final UserService userService;

    public StudentController(GradeService gradeService, UserService userService) {
        this.gradeService = gradeService;
        this.userService = userService;
    }

    @GetMapping("/report/{studentId}")
    public StudentReportCard getMyReport(@PathVariable Long studentId) {
        User student = userService.findById(studentId);

        List<Grade> grades = gradeService.getGradesByStudent(studentId);
        double avg = gradeService.calculateAverage(grades);
        String result = (avg >= 5.0) ? "PASSED" : "FAILED";

        return new StudentReportCard(grades, avg, result);
    }

    @GetMapping("/report/all")
    public ResponseEntity<List<Grade>> getAllGrades() {
        return ResponseEntity.ok(gradeService.getAllGrades());
    }
}