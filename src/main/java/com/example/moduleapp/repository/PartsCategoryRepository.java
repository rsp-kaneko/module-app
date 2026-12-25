package com.example.moduleapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.moduleapp.entity.PartsCategoryEntity;

public interface PartsCategoryRepository extends JpaRepository<PartsCategoryEntity, Integer> {

}
