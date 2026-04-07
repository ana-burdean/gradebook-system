package com.gradebook.controller;

import com.gradebook.model.Grade;
import com.gradebook.model.Role;
import com.gradebook.model.Subject;
import com.gradebook.model.User;
import com.gradebook.service.GradeService;
import com.gradebook.service.SubjectService;
import com.gradebook.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/teacher")
@CrossOrigin(origins = "http://localhost:5173")
public class TeacherController {

    private final SubjectService subjectService;
    private final GradeService gradeService;
    private final UserService userService;

    public TeacherController(SubjectService subjectService, GradeService gradeService, UserService userService) {
        this.subjectService = subjectService;
        this.gradeService = gradeService;
        this.userService = userService;
    }

    @GetMapping("/subjects/all")
    public List<Subject> getAllSubjects() {
        return subjectService.getAllSubjects();
    }

    @GetMapping("/subjects/{teacherId}")
    public List<Subject> getSubjectsByTeacher(@PathVariable Long teacherId) {
        return subjectService.getAllSubjects().stream()
                .filter(s -> s.getTeacherId().equals(teacherId))
                .collect(Collectors.toList());
    }

    @PostMapping("/subjects")
    public Subject createSubject(@RequestBody Subject subject) {
        return subjectService.createSubject(subject);
    }

    @PostMapping("/grades")
    public Grade postGrade(@RequestBody Grade grade) {
        return gradeService.addGrade(grade);
    }

    @PutMapping("/grades")
    public Grade updateGrade(@RequestBody Grade grade) {
        return gradeService.updateGrade(grade);
    }

    @DeleteMapping("/grades/{id}")
    public void deleteGrade(@PathVariable Long id) {
        gradeService.deleteGrade(id);
    }

    @GetMapping("/students")
    public List<User> getAllStudents() {
        return userService.getAllUsers().stream()
                .filter(u -> u.getRole() == Role.STUDENT)
                .collect(Collectors.toList());
    }
}