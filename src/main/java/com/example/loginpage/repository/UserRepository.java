package com.example.loginpage.repository;

import com.example.loginpage.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Check if username already exists
    boolean existsByUsername(String username);

    // Optional: find user by username (for login)
    User findByUsername(String username);
}

