package com.example.moduleapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.moduleapp.entity.PartsItemEntity;

public interface PartsItemRepository extends JpaRepository<PartsItemEntity, Integer> {

}
