package com.example.moduleapp.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.moduleapp.config.StatusConfig;
import com.example.moduleapp.entity.BikeEntity;
import com.example.moduleapp.entity.UserEntity;
import com.example.moduleapp.repository.BikeRepository;
import com.example.moduleapp.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;


@RestController
@RequestMapping("/api/bikes")
@RequiredArgsConstructor
@Log4j2
public class BikeController {

    private final UserRepository userRepository;
    private final BikeRepository bikeRepository;

    @GetMapping("/getUserBikes")
    public Object getUserBikes(@RequestParam int userId) {
        Map<String, Object> response = new HashMap<>();
        try {
            UserEntity user = this.userRepository.findByIdAndDeleteFlg(userId, StatusConfig.ACTIVE);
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
    
    
}
