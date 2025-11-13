package com.example.employee_management_system.controller;

import com.example.employee_management_system.entity.Employee;
import com.example.employee_management_system.service.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("api/employees")
@CrossOrigin(origins = "http://localhost:5173/")
@RequiredArgsConstructor
public class EmployeeController {

    private final EmployeeService service = new EmployeeService();

    // Get all employees
    @GetMapping
    public List<Employee> getAllEmployees() {
        return service.getAllEmployees();
    }

    // Get employee by ID
    @GetMapping("/{id}")
    public Employee getEmployeeById(@PathVariable Long id) {
        return service.getEmployeeById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
    }

    // Get employee by email (query parameter)
    @GetMapping("/email")
    public Employee getEmployeeByEmail(@RequestParam String email) {
        return service.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
    }

    // Create new employee
    @PostMapping
    public Employee createEmployee(@RequestBody Employee employee) {
        return service.createEmployee(employee);
    }

    // Update employee
    @PutMapping("/{id}")
    public Employee updateEmployee(@PathVariable Long id, @RequestBody Employee employee) throws Throwable {
        return service.updateEmployee(id, employee);
    }

    // Delete employee
    @DeleteMapping("/{id}")
    public void deleteEmployee(@PathVariable Long id) {
        service.deleteEmployee(id);
    }

    // Login
    @PostMapping("/login")
    public ResponseEntity<Employee> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        Employee emp = service.findByEmailAndPassword(email, password);
        if (emp != null) {
            return ResponseEntity.ok(emp);
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }
}
