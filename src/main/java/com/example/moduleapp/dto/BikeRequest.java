package com.example.moduleapp.dto;

import lombok.Data;

@Data
public class BikeRequest {
    
    private Integer id;
    private Integer userId;
    private String makerName;
    private String modelName;
    private Integer price;
    private String purchaseDate;
    private String specJson;

}
