package com.finance.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
public class Client {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank private String name;
    @Email private String email;
    @NotBlank private String phone;
    @NotBlank private String message;
    private String loanType;
    private String status = "PENDING";

    public Client() {}

    public Long getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public String getLoanType() { return loanType; }
    public void setLoanType(String loanType) { this.loanType = loanType; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
