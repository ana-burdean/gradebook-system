package com.gradebook.util;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
public class FileService {
    private final ObjectMapper objectMapper = new ObjectMapper();

    public <T> void writeToFile(String fileName, List<T> data) {
        try {
            objectMapper.writeValue(new File(fileName), data);
        } catch (IOException e) {
            System.err.println("Error writing to file: " + e.getMessage());
        }
    }

    public <T> List<T> readFromFile(String fileName, Class<T> clazz) {
        try {
            File file = new File(fileName);

            if (!file.exists()) return new ArrayList<>();
            return objectMapper.readValue(file,
                    objectMapper.getTypeFactory().constructCollectionType(List.class, clazz));
        } catch (IOException e) {
            System.err.println("Error reading from file: " + e.getMessage());
            return new ArrayList<>();
        }
    }
}