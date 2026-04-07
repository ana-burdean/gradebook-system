package com.gradebook.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Grade {
    private Long id;
    private Double value;    // The actual grade (e.g., 8.5)
    private Long studentId; // Links to the User ID of a Student
    private Long subjectId; // Links to the Subject ID
}