package com.example.moduleapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.moduleapp.entity.PartsItem;

public interface PartsItemRepository extends JpaRepository<PartsItem, Integer> {

}
