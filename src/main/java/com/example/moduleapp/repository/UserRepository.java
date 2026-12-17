package com.example.moduleapp.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.moduleapp.entity.User;

public interface UserRepository extends JpaRepository<User, Integer> {

    Optional<User> findByEmailAndDeleteFlg(String email, Integer deleteFlg);
}
