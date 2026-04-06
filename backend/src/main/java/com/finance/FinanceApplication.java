package com.finance;

import com.finance.model.*;
import com.finance.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.List;

@SpringBootApplication
public class FinanceApplication {

    public static void main(String[] args) {
        SpringApplication.run(FinanceApplication.class, args);
    }

    @Bean
    CommandLineRunner seedData(BranchRepository branchRepo, EmployeeRepository empRepo,
                               LoanProductRepository loanRepo, ClientRepository clientRepo) {
        return args -> {
            // Seed Branches - Laxmi Finance
            Branch b1 = branchRepo.save(new Branch("Laxmi Finance - Main Branch", "12 MG Road, Pune, Maharashtra 411001", "+91-9535794982", "praveenwalad07@gmail.com", "Mon-Sat 9AM-6PM"));
            Branch b2 = branchRepo.save(new Branch("Laxmi Finance - Mumbai Branch", "45 Linking Road, Bandra West, Mumbai 400050", "+91-9535794982", "praveenwalad07@gmail.com", "Mon-Sat 9AM-7PM"));
            Branch b3 = branchRepo.save(new Branch("Laxmi Finance - Nashik Branch", "78 College Road, Nashik, Maharashtra 422005", "+91-9535794982", "praveenwalad07@gmail.com", "Mon-Fri 9AM-5PM"));
            Branch b4 = branchRepo.save(new Branch("Laxmi Finance - Nagpur Branch", "34 Sitabuldi, Nagpur, Maharashtra 440012", "+91-9535794982", "praveenwalad07@gmail.com", "Mon-Sat 9AM-6PM"));

            // Seed Employees
            empRepo.save(new Employee("Rajesh Sharma", "Loan Officer", "+91-98765-11001", "rajesh.sharma@laxmifinance.in", b1));
            empRepo.save(new Employee("Priya Desai", "Branch Manager", "+91-98765-11002", "priya.desai@laxmifinance.in", b1));
            empRepo.save(new Employee("Amit Kulkarni", "Financial Advisor", "+91-98765-22001", "amit.k@laxmifinance.in", b2));
            empRepo.save(new Employee("Sneha Patil", "Loan Officer", "+91-98765-22002", "sneha.p@laxmifinance.in", b2));
            empRepo.save(new Employee("Vikram Joshi", "Branch Manager", "+91-98765-33001", "vikram.j@laxmifinance.in", b3));
            empRepo.save(new Employee("Meena Rao", "Customer Service", "+91-98765-33002", "meena.r@laxmifinance.in", b3));
            empRepo.save(new Employee("Suresh Nair", "Financial Advisor", "+91-98765-44001", "suresh.n@laxmifinance.in", b4));
            empRepo.save(new Employee("Kavita Mehta", "Branch Manager", "+91-98765-44002", "kavita.m@laxmifinance.in", b4));

            // Seed Loan Products
            loanRepo.save(new LoanProduct("Home Loan", "MORTGAGE", 6.5, 7.2, 5000000, 50000, 30, "Purchase or refinance your dream home with competitive rates.", List.of("Proof of Income", "Credit Score 650+", "Property Documents", "ID Proof")));
            loanRepo.save(new LoanProduct("Personal Loan", "PERSONAL", 10.5, 14.0, 100000, 1000, 7, "Quick personal loans for any purpose with minimal documentation.", List.of("Proof of Income", "Credit Score 600+", "ID Proof", "Bank Statements")));
            loanRepo.save(new LoanProduct("Auto Loan", "AUTO", 7.0, 9.5, 500000, 5000, 7, "Finance your new or used vehicle with flexible repayment options.", List.of("Proof of Income", "Vehicle Documents", "ID Proof", "Insurance")));
            loanRepo.save(new LoanProduct("Business Loan", "BUSINESS", 9.0, 13.0, 2000000, 10000, 15, "Grow your business with our tailored financing solutions.", List.of("Business Registration", "Financial Statements", "Business Plan", "Tax Returns")));
            loanRepo.save(new LoanProduct("Education Loan", "EDUCATION", 5.5, 8.0, 200000, 5000, 15, "Invest in your future with affordable education financing.", List.of("Admission Letter", "Course Details", "Co-applicant Income Proof", "ID Proof")));
            loanRepo.save(new LoanProduct("Gold Loan", "GOLD", 8.0, 10.0, 500000, 1000, 1, "Instant loans against gold with same-day disbursement.", List.of("Gold Jewelry/Coins", "ID Proof", "Address Proof")));
        };
    }
}
