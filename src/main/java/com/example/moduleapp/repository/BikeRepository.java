package com.example.moduleapp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.moduleapp.entity.BikeEntity;
import com.example.moduleapp.entity.UserEntity;

public interface BikeRepository extends JpaRepository<BikeEntity, Integer> {

    BikeEntity findByIdAndDeleteFlg(Integer id, Integer deleteFlg);
    BikeEntity findByIdAndUserIdAndDeleteFlg(Integer id, Integer userId, Integer deleteFlg);
    List<BikeEntity> findByUserAndDeleteFlgOrderByPurchaseDateDesc(UserEntity user, int deleteFlg);

}
