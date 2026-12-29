package com.example.moduleapp.service;

import java.sql.Date;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.moduleapp.config.StatusConfig;
import com.example.moduleapp.dto.PartsItemRequest;
import com.example.moduleapp.entity.BikeEntity;
import com.example.moduleapp.entity.PartsCategoryEntity;
import com.example.moduleapp.entity.PartsItemEntity;
import com.example.moduleapp.entity.UserEntity;
import com.example.moduleapp.repository.BikeRepository;
import com.example.moduleapp.repository.PartsCategoryRepository;
import com.example.moduleapp.repository.PartsItemRepository;
import com.example.moduleapp.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;

@Service
@RequiredArgsConstructor
@Log4j2
public class PartsItemService {
    
    private final UserRepository userRepository;
    private final BikeRepository bikeRepository;
    private final PartsCategoryRepository partsCategoryRepository;
    private final PartsItemRepository partsItemRepository;

    @Transactional
    public void createParts(PartsItemRequest request, Integer userId) {
        try {
            UserEntity user = this.userRepository.findByIdAndDeleteFlg(userId, StatusConfig.ACTIVE);
            BikeEntity bike = this.bikeRepository.findByIdAndDeleteFlg(request.getBikeId(), StatusConfig.ACTIVE);
            Optional<PartsCategoryEntity> category = this.partsCategoryRepository.findById(request.getPartsCategoryId());
            PartsItemEntity entity = new PartsItemEntity();
            entity.setPartsCategory(category.get());
            entity.setUser(user);
            entity.setBike(bike);
            entity.setPartsName(request.getPartsName());
            entity.setPrice(request.getPrice());
            Date changedAt = Date.valueOf(request.getChangedAt());
            entity.setChangedAt(changedAt);
            this.partsItemRepository.save(entity);

        } catch (Exception e) {
            log.error(e);
        }
    }

    @Transactional
    public void updateParts(PartsItemRequest request) {
        try {
            Optional<PartsCategoryEntity> category = this.partsCategoryRepository.findById(request.getPartsCategoryId());
            PartsItemEntity entity = this.partsItemRepository.findByIdAndDeleteFlg(request.getId(), StatusConfig.ACTIVE);
            entity.setPartsCategory(category.get());
            entity.setPartsName(request.getPartsName());
            entity.setPrice(request.getPrice());
            Date changedAt = Date.valueOf(request.getChangedAt());
            entity.setChangedAt(changedAt);
            this.partsItemRepository.save(entity);

        } catch (Exception e) {
            log.error(e);
        }
    }

    @Transactional
    public void deleteParts(Integer id) {
        try {
            PartsItemEntity entity = this.partsItemRepository.findByIdAndDeleteFlg(id, StatusConfig.ACTIVE);
            entity.setDeleteFlg(StatusConfig.DELETE);
            this.partsItemRepository.save(entity);

        } catch (Exception e) {
            log.error(e);
        }
    }

}
