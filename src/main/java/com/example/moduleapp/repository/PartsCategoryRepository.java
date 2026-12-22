package com.example.moduleapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.moduleapp.entity.PartsCategory;

public interface PartsCategoryRepository extends JpaRepository<PartsCategory, Integer> {

}
