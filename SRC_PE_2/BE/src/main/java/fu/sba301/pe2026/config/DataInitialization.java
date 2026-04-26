package fu.sba301.pe2026.config;

import fu.sba301.pe2026.entity.Product;
import fu.sba301.pe2026.entity.ProductCategory;
import fu.sba301.pe2026.repository.ProductCategoryRepository;
import fu.sba301.pe2026.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Date;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitialization implements CommandLineRunner {
    
    private final ProductCategoryRepository ProductCategoryRepository;
    private final ProductRepository ProductRepository;

    @Override
    public void run(String... args) throws Exception {
        if (ProductCategoryRepository.count() == 0) {
            ProductCategory sport = ProductCategoryRepository.save(new ProductCategory(0L, "Phones", "Smartphones and cellular devices"));
            ProductCategory casual = ProductCategoryRepository.save(new ProductCategory(0L, "Computers", "Laptops and desktop computers"));
            ProductCategory formal = ProductCategoryRepository.save(new ProductCategory(0L, "Tablets", "Tablet devices and e-readers"));
            ProductCategory running = ProductCategoryRepository.save(new ProductCategory(0L, "TVs", "Televisions and home theater"));
            ProductCategory basketball = ProductCategoryRepository.save(new ProductCategory(0L, "Gaming", "Gaming consoles and accessories"));
            System.out.println("Initial Product categories created successfully!");
            

        } else {
            if (ProductRepository.count() == 0) {
                ProductCategory sport = ProductCategoryRepository.findByCategoryName("Phones");
                ProductCategory casual = ProductCategoryRepository.findByCategoryName("Computers");
                ProductCategory formal = ProductCategoryRepository.findByCategoryName("Tablets");
                ProductCategory running = ProductCategoryRepository.findByCategoryName("TVs");
                ProductCategory basketball = ProductCategoryRepository.findByCategoryName("Gaming");
                ProductRepository.saveAll(List.of(
                        new Product(0L, "iPhone 15 Pro", 1200.0, 50, "Apple", new Date(), new Date(), sport),
                        new Product(0L, "MacBook Pro 16", 2500.0, 30, "Apple", new Date(), new Date(), casual),
                        new Product(0L, "Samsung Galaxy S24", 1000.0, 100, "Samsung", new Date(), new Date(), formal),
                        new Product(0L, "Sony PlayStation 5", 500.0, 25, "Sony", new Date(), new Date(), basketball),
                        new Product(0L, "LG OLED TV 65", 1500.0, 40, "LG", new Date(), new Date(), running),
                        new Product(0L, "Dell XPS 13", 1300.0, 60, "Dell", new Date(), new Date(), casual),
                        new Product(0L, "Apple Watch Series 9", 400.0, 35, "Apple", new Date(), new Date(), sport),
                        new Product(0L, "Canon EOS R5", 3500.0, 80, "Canon", new Date(), new Date(), running),
                        new Product(0L, "Bose QuietComfort", 350.0, 70, "Bose", new Date(), new Date(), casual),
                        new Product(0L, "Nintendo Switch", 300.0, 90, "Nintendo", new Date(), new Date(), formal)
                ));
                System.out.println("Initial Product data created successfully!");
            }
        }
    }
}

