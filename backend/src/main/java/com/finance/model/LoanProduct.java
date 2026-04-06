package com.finance.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
public class LoanProduct {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String type;
    private double minInterestRate;
    private double maxInterestRate;
    private double maxAmount;
    private double minAmount;
    private int processingDays;
    private String description;

    @ElementCollection
    private List<String> requirements;

    public LoanProduct() {}
    public LoanProduct(String name, String type, double minRate, double maxRate,
                       double maxAmount, double minAmount, int processingDays,
                       String description, List<String> requirements) {
        this.name = name; this.type = type; this.minInterestRate = minRate;
        this.maxInterestRate = maxRate; this.maxAmount = maxAmount;
        this.minAmount = minAmount; this.processingDays = processingDays;
        this.description = description; this.requirements = requirements;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getType() { return type; }
    public double getMinInterestRate() { return minInterestRate; }
    public double getMaxInterestRate() { return maxInterestRate; }
    public double getMaxAmount() { return maxAmount; }
    public double getMinAmount() { return minAmount; }
    public int getProcessingDays() { return processingDays; }
    public String getDescription() { return description; }
    public List<String> getRequirements() { return requirements; }
}
