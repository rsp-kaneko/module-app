package com.example.moduleapp.controller;

import org.springframework.web.bind.annotation.RestController;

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
import com.example.moduleapp.security.LoginUser;
import com.example.moduleapp.service.PartsItemService;

import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;



@RestController
@RequestMapping("/api/parts")
@RequiredArgsConstructor
@Log4j2
public class PartsItemController {

    private final UserRepository userRepository;
    private final BikeRepository bikeRepository;
    private final PartsCategoryRepository partsCategoryRepository;
    private final PartsItemRepository partsItemRepository;
    private final PartsItemService partsItemService;

    @GetMapping("/getCategories")
    public Object getPartsCategories() {
        Map<String, Object> response = new HashMap<>();
        try {
            List<PartsCategoryEntity> partsCategories = this.partsCategoryRepository.findAll();
            response.put("status", HttpStatus.OK.value());
            response.put("partsCategories", partsCategories);

        } catch (Exception e) {
            response.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
            response.put("error", e.getMessage());
            log.error("[ERROR] /api/parts/getCategories");
            log.error(e);
        }

        return response;
    }

    @PostMapping("/getBikeParts")
    public Object getBikeParts(@RequestParam Integer bikeId, @AuthenticationPrincipal LoginUser loginUser) {
        Map<String, Object> response = new HashMap<>();
        try {
            UserEntity user = this.userRepository.findByIdAndDeleteFlg(loginUser.getId(), StatusConfig.ACTIVE);
            BikeEntity bike = this.bikeRepository.findByIdAndDeleteFlg(bikeId, StatusConfig.ACTIVE);
            List<PartsItemEntity> parts = this.partsItemRepository.findByUserAndBikeAndDeleteFlgOrderByChangedAtDesc(user, bike, StatusConfig.ACTIVE);
            response.put("status", HttpStatus.OK.value());
            response.put("parts", parts);

        } catch (Exception e) {
            response.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
            response.put("error", e.getMessage());
            log.error("[ERROR] /api/parts/getBikeParts");
            log.error(e);
        }

        return response;
    }

    @PostMapping("/createParts")
    public Object createParts(@RequestBody PartsItemRequest request, @AuthenticationPrincipal LoginUser loginUser) {
        Map<String, Object> response = new HashMap<>();
        try {
            this.partsItemService.createParts(request, loginUser.getId());
            response.put("status", HttpStatus.OK.value());

        } catch (Exception e) {
            response.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
            response.put("error", e.getMessage());
            log.error("[ERROR] /api/parts/createParts");
            log.error(e);
        }

        return response;
    }

    @PutMapping("/{id}/updateParts")
    public Object updateParts(@RequestBody PartsItemRequest request) {
        Map<String, Object> response = new HashMap<>();
        try {
            this.partsItemService.updateParts(request);
            response.put("status", HttpStatus.OK.value());

        } catch (Exception e) {
            response.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
            response.put("error", e.getMessage());
            log.error("[ERROR] /api/parts/"+request.getId()+"/updateParts");
            log.error(e);
        }

        return response;
    }

    @DeleteMapping("/{id}/deleteParts")
    public Object deleteParts(@PathVariable Integer id) {
        Map<String, Object> response = new HashMap<>();
        try {
            this.partsItemService.deleteParts(id);
            response.put("status", HttpStatus.OK.value());

        } catch (Exception e) {
            response.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
            response.put("error", e.getMessage());
            log.error("[ERROR] /api/parts/"+id+"/deleteParts");
            log.error(e);
        }

        return response;
    }
    
    
    
}
