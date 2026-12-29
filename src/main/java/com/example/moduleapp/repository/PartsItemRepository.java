package com.example.moduleapp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.moduleapp.entity.BikeEntity;
import com.example.moduleapp.entity.PartsItemEntity;
import com.example.moduleapp.entity.UserEntity;

public interface PartsItemRepository extends JpaRepository<PartsItemEntity, Integer> {

    PartsItemEntity findByIdAndDeleteFlg(Integer id, Integer deleteFlg);
    List<PartsItemEntity> findByUserAndBikeAndDeleteFlgOrderByChangedAtDesc(UserEntity user, BikeEntity bike, Integer deleteFlg);

}
