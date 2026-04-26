package fu.sba301.pe2026.service;

import fu.sba301.pe2026.dto.PageResponse;
import fu.sba301.pe2026.dto.ProductRequest;
import fu.sba301.pe2026.dto.ProductResponse;
import org.springframework.data.domain.Pageable;

import java.util.Optional;

public interface ProductService {
    ProductResponse createProduct(ProductRequest request);
    Optional<ProductResponse> getProductById(Long id);
    PageResponse<ProductResponse> searchProduct(String name, String categoryName, Pageable pageable);
    ProductResponse updateProduct(Long id, ProductRequest request);
    void deleteProduct(Long id);
}

