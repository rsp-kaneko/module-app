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
import lombok.extern.log4j.Log4j2;

@Service
@RequiredArgsConstructor
@Log4j2
public class BikeService {
    
    private final UserRepository userRepository;
    private final BikeRepository bikeRepository;

    @Transactional
    public void createBike(BikeRequest request) {
        try {
            UserEntity user = this.userRepository.findByIdAndDeleteFlg(request.getUserId(), StatusConfig.ACTIVE);
            BikeEntity entity = new BikeEntity();
            entity.setUser(user);
            entity.setMakerName(request.getMakerName());
            entity.setModelName(request.getModelName());
            entity.setPrice(request.getPrice());
            Date purchaseDate = Date.valueOf(request.getPurchaseDate());
            entity.setPurchaseDate(purchaseDate);
            entity.setSpecJson(request.getSpecJson());
            this.bikeRepository.save(entity);

        } catch (Exception e) {
            log.error(e);
        }
    }

    @Transactional
    public void editBike(BikeRequest request) {
        try {
            BikeEntity entity = this.bikeRepository.findByIdAndDeleteFlg(request.getId(), StatusConfig.ACTIVE);
            entity.setMakerName(request.getMakerName());
            entity.setModelName(request.getModelName());
            entity.setPrice(request.getPrice());
            Date purchaseDate = Date.valueOf(request.getPurchaseDate());
            entity.setPurchaseDate(purchaseDate);
            entity.setSpecJson(request.getSpecJson());
            this.bikeRepository.save(entity);

        } catch (Exception e) {
            log.error(e);
        }
    }

    @Transactional
    public void deleteBike(Integer id) {
        try {
            BikeEntity entity = this.bikeRepository.findByIdAndDeleteFlg(id, StatusConfig.ACTIVE);
            entity.setDeleteFlg(StatusConfig.DELETE);
            this.bikeRepository.save(entity);

        } catch (Exception e) {
            log.error(e);
        }
    }

}
