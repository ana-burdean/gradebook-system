package com.gradebook.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.gradebook.model.Subject;
import com.gradebook.util.FileService;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class SubjectService {
    private final FileService fileService;
    private final String FILE_NAME = "data/subjects.json";

    public SubjectService(FileService fileService) {
        this.fileService = fileService;
    }

    public List<Subject> getAllSubjects() {
        List<Subject> subjects = fileService.readFromFile("data/subjects.json", Subject.class);
        return subjects != null ? subjects : new ArrayList<>();
    }

    public List<Subject> getSubjectsByTeacher(Long teacherId) {
        return getAllSubjects().stream()
                .filter(s -> s.getTeacherId().equals(teacherId))
                .collect(Collectors.toList());
    }

    public Subject createSubject(Subject subject) {
        List<Subject> subjects = getAllSubjects();
        long nextId = subjects.stream().mapToLong(Subject::getId).max().orElse(0) + 1;
        subject.setId(nextId);
        subjects.add(subject);
        fileService.writeToFile(FILE_NAME, subjects);
        return subject;
    }
}