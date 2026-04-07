package com.gradebook;

import com.gradebook.model.Role;
import com.gradebook.model.User;
import com.gradebook.service.UserService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.List;

@SpringBootApplication
public class BackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(BackendApplication.class, args);
    }

    /**
     * This bean runs automatically after the application context is loaded.
     * It checks if the user list is empty and creates a default admin.
     */
    @Bean
    CommandLineRunner initDatabase(UserService userService) {
        return args -> {
            // 1. Fetch current users
            List<User> existingUsers = userService.getAllUsers();

            // 2. If no users exist, create the first Admin
            if (existingUsers.isEmpty()) {
                System.out.println("⚠️ DATABASE EMPTY: Generating default admin credentials...");

                User defaultAdmin = new User();
                defaultAdmin.setUsername("admin");
                defaultAdmin.setPassword("123"); // UserService handles the hashing!
                defaultAdmin.setRole(Role.ADMIN);

                // 3. Save via UserService (triggers BCrypt hashing)
                userService.createUser(defaultAdmin);

                System.out.println("✅ Default admin created successfully!");
                System.out.println("👉 Username: admin");
                System.out.println("👉 Password: 123");
            } else {
                System.out.println("ℹ️ Database contains " + existingUsers.size() + " users. Skipping seeder.");
            }
        };
    }
}