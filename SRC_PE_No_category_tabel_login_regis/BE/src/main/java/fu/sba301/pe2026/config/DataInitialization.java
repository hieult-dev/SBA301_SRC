package fu.sba301.pe2026.config;

import fu.sba301.pe2026.entity.Tour;
import fu.sba301.pe2026.repository.TourRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitialization implements CommandLineRunner {
    
    private final TourRepository tourRepository;

    @Override
    public void run(String... args) throws Exception {
        if (tourRepository.count() == 0) {
            tourRepository.saveAll(List.of(
                    new Tour(null, "Du lịch Hạ Long", "Quảng Ninh", 1500.0),
                    new Tour(null, "Du lịch Đà Nẵng", "Đà Nẵng", 2500.0),
                    new Tour(null, "Khám phá Sapa", "Lào Cai", 1800.0),
                    new Tour(null, "Nha Trang Biển Gọi", "Khánh Hòa", 2000.0),
                    new Tour(null, "Châu Âu Huyền Bí", "Pháp", 50000.0)
            ));
            System.out.println("Initial tour data created successfully!");
        }
    }
}
