package com.example.moduleapp.entity;

import java.sql.Date;
import java.sql.Timestamp;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "parts_items")
@Data
public class PartsItemEntity {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "parts_category_id")
    private PartsCategoryEntity partsCategory;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private UserEntity user;
    
    @ManyToOne
    @JoinColumn(name = "bike_id")
    private BikeEntity bike;

    @Column(name = "parts_name")
    private String partsName;
    
    @Column(name = "price")
    private Integer price;
    
    @Column(name = "changed_at")
    private Date changedAt;

    @Column(name = "durability")
    private Integer durability;

    @Column(name = "delete_flg")
    private Integer deleteFlg = 0;

    @Column(name = "created_at", insertable = false, updatable = false)
    private Timestamp createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private Timestamp updatedAt;
    
}
