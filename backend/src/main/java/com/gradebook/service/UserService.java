package com.gradebook.service;

import com.gradebook.exception.UserNotFoundException;
import com.gradebook.model.User;
import com.gradebook.util.FileService;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class UserService implements UserDetailsService {

    private final FileService fileService;
    private final PasswordEncoder passwordEncoder;
    private final String FILE_NAME = "data/users.json";

    public UserService(FileService fileService, PasswordEncoder passwordEncoder) {
        this.fileService = fileService;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = findByUsername(username);
        if (user == null) {
            throw new UsernameNotFoundException("User not found: " + username);
        }

        return org.springframework.security.core.userdetails.User
                .withUsername(user.getUsername())
                .password(user.getPassword())
                .authorities(user.getRole().name())
                .build();
    }

    public User findByUsername(String username) {
        return getAllUsers().stream()
                .filter(u -> u.getUsername().equalsIgnoreCase(username))
                .findFirst()
                .orElseThrow(() -> new UserNotFoundException("User " + username + " not found"));
    }

    public List<User> getAllUsers() {
        List<User> users = fileService.readFromFile(FILE_NAME, User.class);
        return users != null ? users : new ArrayList<>();
    }

    public User createUser(User user) {
        List<User> users = new ArrayList<>(getAllUsers());
        long nextId = users.stream().mapToLong(User::getId).max().orElse(0) + 1;
        user.setId(nextId);
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        users.add(user);
        fileService.writeToFile(FILE_NAME, users);
        return user;
    }

    public User updateUserBasicInfo(Long id, User updatedData) {
        List<User> users = getAllUsers();
        for (User u : users) {
            if (u.getId().equals(id)) {
                u.setUsername(updatedData.getUsername());
                u.setRole(updatedData.getRole());
                fileService.writeToFile(FILE_NAME, users);
                return u;
            }
        }
        return null;
    }

    public void deleteUser(Long id) {
        List<User> users = new ArrayList<>(getAllUsers());
        users.removeIf(u -> u.getId().equals(id));
        fileService.writeToFile(FILE_NAME, users);
    }

    public User findById(Long id) {
        return getAllUsers().stream()
                .filter(u -> u.getId().equals(id))
                .findFirst()
                .orElseThrow(() -> new UserNotFoundException("Student with ID " + id + " not found"));
    }

}