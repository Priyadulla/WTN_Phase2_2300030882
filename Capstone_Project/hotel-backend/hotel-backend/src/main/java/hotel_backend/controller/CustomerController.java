
package hotel_backend.controller;

import hotel_backend.entity.Customer;
import hotel_backend.service.CustomerService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

import java.util.Map;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "http://localhost:5176")
public class CustomerController {

    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Customer customer) {

        try {
            Customer saved = customerService.registerCustomer(customer);

            return ResponseEntity.ok(Map.of(
                    "id", saved.getId(),
                    "name", saved.getName(),
                    "email", saved.getEmail(),
                    "phone", saved.getPhone() == null ? "" : saved.getPhone()
            ));

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Customer customer) {

        try {
            Customer loggedIn = customerService.loginCustomer(
                    customer.getEmail(),
                    customer.getPassword()
            );

            return ResponseEntity.ok(Map.of(
                    "id", loggedIn.getId(),
                    "name", loggedIn.getName(),
                    "email", loggedIn.getEmail(),
                    "phone", loggedIn.getPhone() == null ? "" : loggedIn.getPhone()
            ));

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", e.getMessage()));
        }
    }
}
