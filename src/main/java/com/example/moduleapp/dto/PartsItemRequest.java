package com.example.moduleapp.dto;

import lombok.Data;

@Data
public class PartsItemRequest {
    
    private Integer id;
    private Integer partsCategoryId;
    private Integer bikeId;
    private String partsName;
    private Integer price;
    private String changedAt;
    private Integer durability;

}
