package com.gradebook.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.gradebook.model.Grade;
import com.gradebook.util.FileService;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class GradeService {
    private final FileService fileService;

    public GradeService(FileService fileService) {
        this.fileService = fileService;
    }

    public List<Grade> getAllGrades() {
        List<Grade> grades = fileService.readFromFile("data/grades.json", Grade.class);
        return grades != null ? grades : new ArrayList<>();
    }

    public List<Grade> getGradesByStudent(Long studentId) {
        return getAllGrades().stream()
                .filter(g -> g.getStudentId().equals(studentId))
                .collect(Collectors.toList());
    }

    public double calculateAverage(List<Grade> grades) {
        if (grades == null || grades.isEmpty()) return 0.0;

        Map<Long, List<Grade>> gradesBySubject = grades.stream()
                .collect(Collectors.groupingBy(Grade::getSubjectId));

        List<Double> subjectAverages = gradesBySubject.values().stream()
                .map(subjectGrades -> subjectGrades.stream()
                        .mapToDouble(Grade::getValue)
                        .average()
                        .orElse(0.0))
                .collect(Collectors.toList());

        return subjectAverages.stream()
                .mapToDouble(Double::doubleValue)
                .average()
                .orElse(0.0);
    }

    public Grade addGrade(Grade grade) {
        List<Grade> grades = new ArrayList<>(getAllGrades());
        long nextId = grades.stream().mapToLong(Grade::getId).max().orElse(0) + 1;
        grade.setId(nextId);
        grades.add(grade);
        fileService.writeToFile("data/grades.json", grades);
        return grade;
    }

    public Grade updateGrade(Grade updatedGrade) {
        List<Grade> grades = new ArrayList<>(getAllGrades());
        for (int i = 0; i < grades.size(); i++) {
            if (grades.get(i).getId().equals(updatedGrade.getId())) {
                grades.set(i, updatedGrade);
                fileService.writeToFile("data/grades.json", grades);
                return updatedGrade;
            }
        }
        return null;
    }

    public void deleteGrade(Long id) {
        List<Grade> grades = new ArrayList<>(getAllGrades());
        grades.removeIf(g -> g.getId().equals(id));
        fileService.writeToFile("data/grades.json", grades);
    }
}