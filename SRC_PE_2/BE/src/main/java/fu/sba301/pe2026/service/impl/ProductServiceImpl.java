package fu.sba301.pe2026.service.impl;

import fu.sba301.pe2026.dto.PageResponse;
import fu.sba301.pe2026.dto.ProductRequest;
import fu.sba301.pe2026.dto.ProductResponse;
import fu.sba301.pe2026.entity.Product;
import fu.sba301.pe2026.entity.ProductCategory;
import fu.sba301.pe2026.repository.ProductCategoryRepository;
import fu.sba301.pe2026.repository.ProductRepository;
import fu.sba301.pe2026.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {
    
    private final ProductRepository ProductRepository;
    private final ProductCategoryRepository ProductCategoryRepository;

    @Override
    public ProductResponse createProduct(ProductRequest request) {
        Product Product = new Product();
        Product.setProductName(request.getProductName());
        Product.setPrice(request.getPrice());
        Product.setQuantity(request.getQuantity());
        Product.setManufacturer(request.getManufacturer());
        Product.setProductionDate(request.getProductionDate());
        Product.setImportDate(request.getImportDate());
        
        if (request.getCategoryId() != null) {
            ProductCategory category = ProductCategoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            Product.setProductCategory(category);
        }
        
        Product savedProduct = ProductRepository.save(Product);
        return convertToResponse(savedProduct);
    }

    @Override
    public Optional<ProductResponse> getProductById(Long id) {
        return ProductRepository.findById(id).map(this::convertToResponse);
    }

    @Override
    public PageResponse<ProductResponse> searchProduct(String name, String categoryName, Pageable pageable) {
        Page<Product> ProductPage;
        if (name != null && categoryName != null) {
            ProductPage = ProductRepository.findByProductNameContainingIgnoreCaseAndProductCategoryCategoryNameContainingIgnoreCase(name, categoryName, pageable);
        } else if (name != null) {
            ProductPage = ProductRepository.findByProductNameContainingIgnoreCase(name, pageable);
        } else if (categoryName != null) {
            ProductPage = ProductRepository.findByProductCategoryCategoryNameContainingIgnoreCase(categoryName, pageable);
        } else {
            ProductPage = ProductRepository.findAll(pageable);
        }
        
        List<ProductResponse> content = ProductPage.getContent().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
        
        return new PageResponse<>(
                content,
                ProductPage.getNumber(),
                ProductPage.getSize(),
                ProductPage.getTotalElements(),
                ProductPage.getTotalPages(),
                ProductPage.isFirst(),
                ProductPage.isLast()
        );
    }

    @Override
    public void deleteProduct(Long id) {
        ProductRepository.deleteById(id);
    }

    @Override
    public ProductResponse updateProduct(Long id, ProductRequest request) {
        Product product = ProductRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        
        product.setProductName(request.getProductName());
        product.setPrice(request.getPrice());
        product.setQuantity(request.getQuantity());
        product.setManufacturer(request.getManufacturer());
        product.setProductionDate(request.getProductionDate());
        product.setImportDate(request.getImportDate());
        
        if (request.getCategoryId() != null) {
            ProductCategory category = ProductCategoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            product.setProductCategory(category);
        } else {
            product.setProductCategory(null);
        }
        
        Product savedProduct = ProductRepository.save(product);
        return convertToResponse(savedProduct);
    }
    
    private ProductResponse convertToResponse(Product Product) {
        ProductResponse response = new ProductResponse();
        response.setProductId(Product.getProductId());
        response.setProductName(Product.getProductName());
        response.setPrice(Product.getPrice());
        response.setQuantity(Product.getQuantity());
        response.setManufacturer(Product.getManufacturer());
        response.setProductionDate(Product.getProductionDate());
        response.setImportDate(Product.getImportDate());
        if (Product.getProductCategory() != null) {
            response.setCategoryName(Product.getProductCategory().getCategoryName());
        }
        return response;
    }
}

