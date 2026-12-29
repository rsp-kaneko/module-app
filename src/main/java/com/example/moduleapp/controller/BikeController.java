package com.example.moduleapp.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.moduleapp.config.StatusConfig;
import com.example.moduleapp.dto.BikeRequest;
import com.example.moduleapp.entity.BikeEntity;
import com.example.moduleapp.entity.UserEntity;
import com.example.moduleapp.repository.BikeRepository;
import com.example.moduleapp.repository.UserRepository;
import com.example.moduleapp.security.LoginUser;
import com.example.moduleapp.service.BikeService;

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



@RestController
@RequestMapping("/api/bikes")
@RequiredArgsConstructor
@Log4j2
public class BikeController {

    private final UserRepository userRepository;
    private final BikeRepository bikeRepository;
    private final BikeService bikeService;

    @GetMapping("/getUserBikes")
    public Object getUserBikes(@AuthenticationPrincipal LoginUser loginUser) {
        Map<String, Object> response = new HashMap<>();
        try {
            UserEntity user = this.userRepository.findByIdAndDeleteFlg(loginUser.getId(), StatusConfig.ACTIVE);
            List<BikeEntity> bikes = this.bikeRepository.findByUserAndDeleteFlgOrderByPurchaseDateDesc(user, StatusConfig.ACTIVE);
            response.put("bikes", bikes);
            response.put("status", HttpStatus.OK.value());

        } catch (Exception e) {
            response.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
            response.put("error", e.getMessage());
            log.error("[ERROR] /api/bikes/getUserBikes");
            log.error(e);
        }

        return response;
    }

    @PostMapping("/createBike")
    public Object createBike(@RequestBody(required = false) BikeRequest request, @AuthenticationPrincipal LoginUser loginUser) {
        Map<String, Object> response = new HashMap<>();
        try {
            this.bikeService.createBike(request, loginUser.getId());
            response.put("status", HttpStatus.OK.value());

        } catch (Exception e) {
            response.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
            response.put("error", e.getMessage());
            log.error("[ERROR] /api/bikes/createBike");
            log.error(e);
        }

        return response;
    }
    
    @PutMapping("/{id}/updateBike")
    public Object updateBike(@RequestBody(required = false) BikeRequest request, @AuthenticationPrincipal LoginUser loginUser) {
        Map<String, Object> response = new HashMap<>();
        try {
            this.bikeService.updateBike(request, loginUser.getId());
            response.put("status", HttpStatus.OK.value());

        } catch (Exception e) {
            response.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
            response.put("error", e.getMessage());
            log.error("[ERROR] /api/bikes/"+request.getId()+"/updateBike");
            log.error(e);
        }

        return response;
    }

    @DeleteMapping("/{id}/deleteBike")
    public Object deleteBike(@PathVariable Integer id, @AuthenticationPrincipal LoginUser loginUser) {
        Map<String, Object> response = new HashMap<>();
        try {
            this.bikeService.deleteBike(id, loginUser.getId());
            response.put("status", HttpStatus.OK.value());

        } catch (Exception e) {
            response.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
            response.put("error", e.getMessage());
            log.error("[ERROR] /api/bikes/"+id+"/deleteBike");
            log.error(e);
        }

        return response;
    }
    
}
