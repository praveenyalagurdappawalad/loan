package com.finance.controller;

import com.finance.model.Branch;
import com.finance.model.Employee;
import com.finance.repository.BranchRepository;
import com.finance.repository.EmployeeRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/branches")
@CrossOrigin(origins = "*")
public class BranchController {

    private final BranchRepository branchRepo;
    private final EmployeeRepository empRepo;

    public BranchController(BranchRepository branchRepo, EmployeeRepository empRepo) {
        this.branchRepo = branchRepo;
        this.empRepo = empRepo;
    }

    @GetMapping
    public List<Branch> getAllBranches() {
        return branchRepo.findAll();
    }

    @GetMapping("/{id}/employees")
    public List<Employee> getEmployeesByBranch(@PathVariable Long id) {
        return empRepo.findByBranchId(id);
    }
}
