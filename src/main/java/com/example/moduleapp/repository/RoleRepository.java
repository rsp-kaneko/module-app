package com.example.moduleapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.moduleapp.entity.RoleEntity;

public interface RoleRepository extends JpaRepository<RoleEntity, Integer> {
    
}
