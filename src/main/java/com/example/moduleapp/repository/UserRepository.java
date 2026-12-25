package com.example.moduleapp.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.moduleapp.entity.UserEntity;

public interface UserRepository extends JpaRepository<UserEntity, Integer> {

    UserEntity findByIdAndDeleteFlg(int userId, int deleteFlg);
    Optional<UserEntity> findByEmailAndDeleteFlg(String email, Integer deleteFlg);
}
