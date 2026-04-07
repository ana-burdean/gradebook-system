package com.gradebook.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StudentReportCard {
    private List<Grade> grades;
    private Double average;
    private String status; // "PASSED" or "FAILED"
}