package fu.sba301.pe2026.repository;

import fu.sba301.pe2026.entity.ComputerCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ComputerCategoryRepository extends JpaRepository<ComputerCategory, Long> {
    ComputerCategory findByCategoryName(String categoryName);
}
