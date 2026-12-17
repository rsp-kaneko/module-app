package com.example.moduleapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.moduleapp.entity.Role;

public interface RoleRepository extends JpaRepository<Role, Integer> {
    
}
