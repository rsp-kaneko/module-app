package com.example.moduleapp.service;

import java.sql.Date;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.moduleapp.config.StatusConfig;
import com.example.moduleapp.dto.BikeRequest;
import com.example.moduleapp.entity.BikeEntity;
import com.example.moduleapp.entity.UserEntity;
import com.example.moduleapp.repository.BikeRepository;
import com.example.moduleapp.repository.UserRepository;

import lombok.RequiredArgsConstructor;

/**
 * バイクデータの登録・更新・削除。
 * userId には必ずログインユーザーの ID を渡すこと(リクエストの値は使わない)。
 * 例外はここで握りつぶさず、呼び出し元の Controller でエラー応答に変換する。
 */
@Service
@RequiredArgsConstructor
public class BikeService {

    private final UserRepository userRepository;
    private final BikeRepository bikeRepository;

    @Transactional
    public void createBike(BikeRequest request, Integer userId) {
        UserEntity user = this.userRepository.findByIdAndDeleteFlg(userId, StatusConfig.ACTIVE);
        BikeEntity entity = new BikeEntity();
        entity.setUser(user);
        entity.setMakerName(request.getMakerName());
        entity.setModelName(request.getModelName());
        entity.setPrice(request.getPrice());
        Date purchaseDate = Date.valueOf(request.getPurchaseDate());
        entity.setPurchaseDate(purchaseDate);
        entity.setSpecJson(request.getSpecJson());
        this.bikeRepository.save(entity);
    }

    @Transactional
    public void updateBike(BikeRequest request, Integer userId) {
        BikeEntity entity = this.findOwnBike(request.getId(), userId);
        entity.setMakerName(request.getMakerName());
        entity.setModelName(request.getModelName());
        entity.setPrice(request.getPrice());
        Date purchaseDate = Date.valueOf(request.getPurchaseDate());
        entity.setPurchaseDate(purchaseDate);
        entity.setSpecJson(request.getSpecJson());
        this.bikeRepository.save(entity);
    }

    @Transactional
    public void deleteBike(Integer id, Integer userId) {
        BikeEntity entity = this.findOwnBike(id, userId);
        entity.setDeleteFlg(StatusConfig.DELETE);
        this.bikeRepository.save(entity);
    }

    // 本人のバイクのみ取得（存在しない場合・他人のバイクの場合は例外）
    private BikeEntity findOwnBike(Integer id, Integer userId) {
        BikeEntity entity = this.bikeRepository.findByIdAndUserIdAndDeleteFlg(id, userId, StatusConfig.ACTIVE);
        if (entity == null) {
            throw new IllegalArgumentException("対象のバイクが見つかりません");
        }
        return entity;
    }

}
