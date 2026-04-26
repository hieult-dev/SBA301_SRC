package fu.sba301.pe2026.repository;

import fu.sba301.pe2026.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    Page<Product> findByProductNameContainingIgnoreCase(String name, Pageable pageable);
    Page<Product> findByProductCategoryCategoryNameContainingIgnoreCase(String categoryName, Pageable pageable);
    Page<Product> findByProductNameContainingIgnoreCaseAndProductCategoryCategoryNameContainingIgnoreCase(String name, String categoryName, Pageable pageable);
}

