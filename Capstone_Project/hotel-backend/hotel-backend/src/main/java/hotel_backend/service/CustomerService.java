
package hotel_backend.service;

import hotel_backend.entity.Customer;
import hotel_backend.repository.CustomerRepository;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;

    private final BCryptPasswordEncoder encoder =
            new BCryptPasswordEncoder();

    public CustomerService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    public Customer registerCustomer(Customer customer) {

        if (customer.getName() == null ||
            customer.getName().isBlank() ||
            customer.getEmail() == null ||
            customer.getEmail().isBlank() ||
            customer.getPassword() == null ||
            customer.getPassword().isBlank()) {

            throw new RuntimeException("Please enter all required details");
        }

        if (customerRepository.existsByEmail(customer.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        customer.setPassword(encoder.encode(customer.getPassword()));

        return customerRepository.save(customer);
    }

    public Customer loginCustomer(String email, String password) {

        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or password"));

        if (!encoder.matches(password, customer.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        return customer;
    }
}
