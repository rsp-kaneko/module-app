package com.example.moduleapp.controller;

import org.springframework.web.bind.annotation.RestController;

import com.example.moduleapp.entity.PartsCategoryEntity;
import com.example.moduleapp.repository.PartsCategoryRepository;
import com.example.moduleapp.repository.PartsItemRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;


@RestController
@RequestMapping("/api/parts")
@RequiredArgsConstructor
@Log4j2
public class PartsItemController {

    private final PartsCategoryRepository partsCategoryRepository;
    private final PartsItemRepository partsItemRepository;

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
    
    
}
