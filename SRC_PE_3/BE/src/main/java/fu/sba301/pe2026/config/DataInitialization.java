package fu.sba301.pe2026.config;

import fu.sba301.pe2026.entity.Computer;
import fu.sba301.pe2026.entity.ComputerCategory;
import fu.sba301.pe2026.repository.ComputerCategoryRepository;
import fu.sba301.pe2026.repository.ComputerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitialization implements CommandLineRunner {
    
    private final ComputerCategoryRepository computerCategoryRepository;
    private final ComputerRepository computerRepository;

    @Override
    public void run(String... args) throws Exception {
        if (computerCategoryRepository.count() == 0) {
            computerCategoryRepository.save(new ComputerCategory(0L, "Gaming", "High-performance computers for gaming"));
            computerCategoryRepository.save(new ComputerCategory(0L, "Office", "Reliable computers for daily office work"));
            computerCategoryRepository.save(new ComputerCategory(0L, "Developer", "Powerful machines for software development"));
            computerCategoryRepository.save(new ComputerCategory(0L, "Mac", "Apple computers and laptops"));
            computerCategoryRepository.save(new ComputerCategory(0L, "Workstation", "Heavy-duty machines for rendering and AI"));
            System.out.println("Initial computer categories created successfully!");
        }

        if (computerRepository.count() == 0) {
            ComputerCategory gaming = computerCategoryRepository.findByCategoryName("Gaming");
            ComputerCategory office = computerCategoryRepository.findByCategoryName("Office");
            ComputerCategory developer = computerCategoryRepository.findByCategoryName("Developer");
            ComputerCategory mac = computerCategoryRepository.findByCategoryName("Mac");
            ComputerCategory workstation = computerCategoryRepository.findByCategoryName("Workstation");
            
            computerRepository.saveAll(List.of(
                    new Computer(0L, "Alienware Aurora R16", "Dell", 2500.0, 32, 1024, gaming),
                    new Computer(0L, "ROG Zephyrus G14", "ASUS", 1800.0, 16, 1024, gaming),
                    new Computer(0L, "ThinkPad T14", "Lenovo", 1200.0, 16, 512, office),
                    new Computer(0L, "Inspiron 15", "Dell", 800.0, 8, 512, office),
                    new Computer(0L, "XPS 15", "Dell", 2000.0, 32, 1024, developer),
                    new Computer(0L, "ThinkPad P1 Gen 6", "Lenovo", 2800.0, 64, 2048, developer),
                    new Computer(0L, "MacBook Pro M3 Max", "Apple", 3500.0, 36, 1024, mac),
                    new Computer(0L, "MacBook Air M3", "Apple", 1299.0, 16, 512, mac),
                    new Computer(0L, "Precision 7920 Tower", "Dell", 5000.0, 128, 4096, workstation),
                    new Computer(0L, "HP ZBook Fury", "HP", 4200.0, 64, 2048, workstation)
            ));
            System.out.println("Initial computer data created successfully!");
        }
    }
}
