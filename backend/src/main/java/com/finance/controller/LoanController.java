package com.finance.controller;

import com.finance.model.LoanProduct;
import com.finance.repository.LoanProductRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/loans")
@CrossOrigin(origins = "*")
public class LoanController {

    private final LoanProductRepository loanRepo;

    public LoanController(LoanProductRepository loanRepo) {
        this.loanRepo = loanRepo;
    }

    @GetMapping
    public List<LoanProduct> getAllLoans() {
        return loanRepo.findAll();
    }

    @PostMapping("/calculate")
    public Map<String, Object> calculateEMI(@RequestBody Map<String, Double> req) {
        double principal = req.get("principal");
        double annualRate = req.get("rate");
        int months = req.get("months").intValue();

        double monthlyRate = annualRate / 12 / 100;
        double emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months))
                   / (Math.pow(1 + monthlyRate, months) - 1);
        double totalPayment = emi * months;
        double totalInterest = totalPayment - principal;

        return Map.of(
            "emi", Math.round(emi * 100.0) / 100.0,
            "totalPayment", Math.round(totalPayment * 100.0) / 100.0,
            "totalInterest", Math.round(totalInterest * 100.0) / 100.0,
            "principal", principal
        );
    }
}
