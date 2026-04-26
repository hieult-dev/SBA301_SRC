package fu.sba301.pe2026.service.impl;

import fu.sba301.pe2026.dto.ProductCategoryResponse;
import fu.sba301.pe2026.entity.ProductCategory;
import fu.sba301.pe2026.repository.ProductCategoryRepository;
import fu.sba301.pe2026.service.ProductCategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductCategoryServiceImpl implements ProductCategoryService {
    
    private final ProductCategoryRepository ProductCategoryRepository;

    @Override
    public List<ProductCategoryResponse> getAllCategories() {
        return ProductCategoryRepository.findAll().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    private ProductCategoryResponse convertToResponse(ProductCategory category) {
        return new ProductCategoryResponse(
                category.getId(),
                category.getCategoryName(),
                category.getDescription()
        );
    }
}

