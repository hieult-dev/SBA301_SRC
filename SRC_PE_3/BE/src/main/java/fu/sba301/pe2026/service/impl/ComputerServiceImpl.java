package fu.sba301.pe2026.service.impl;

import fu.sba301.pe2026.dto.ComputerRequest;
import fu.sba301.pe2026.dto.ComputerResponse;
import fu.sba301.pe2026.dto.PageResponse;
import fu.sba301.pe2026.entity.Computer;
import fu.sba301.pe2026.entity.ComputerCategory;
import fu.sba301.pe2026.repository.ComputerCategoryRepository;
import fu.sba301.pe2026.repository.ComputerRepository;
import fu.sba301.pe2026.service.ComputerService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ComputerServiceImpl implements ComputerService {

    private final ComputerRepository computerRepository;
    private final ComputerCategoryRepository categoryRepository;

    @Override
    public PageResponse<ComputerResponse> searchComputers(String keyword, String categoryParam, int page, int size, String sortField, String sortDir) {
        Long categoryId = null;
        if (categoryParam != null && !categoryParam.trim().isEmpty()) {
            try {
                categoryId = Long.parseLong(categoryParam);
            } catch (NumberFormatException e) {
                ComputerCategory cat = categoryRepository.findByCategoryName(categoryParam);
                if (cat != null) {
                    categoryId = cat.getId();
                } else {
                    categoryId = -1L; // Not found
                }
            }
        }
        
        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ? Sort.by(sortField).ascending() :
                Sort.by(sortField).descending();

        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<Computer> computerPage = computerRepository.searchComputers(keyword, categoryId, pageable);
        
        List<ComputerResponse> content = computerPage.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
                
        return new PageResponse<>(
                content,
                computerPage.getNumber(),
                computerPage.getSize(),
                computerPage.getTotalElements(),
                computerPage.getTotalPages(),
                computerPage.isFirst(),
                computerPage.isLast()
        );
    }

    @Override
    public ComputerResponse getComputerById(Long id) {
        Computer computer = computerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Computer not found"));
        return mapToResponse(computer);
    }

    @Override
    public ComputerResponse createComputer(ComputerRequest request) {
        ComputerCategory category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
                
        Computer computer = new Computer();
        computer.setComputerName(request.getComputerName());
        computer.setBrand(request.getBrand());
        computer.setPrice(request.getPrice());
        computer.setRam(request.getRam());
        computer.setStorage(request.getStorage());
        computer.setComputerCategory(category);
        
        Computer savedComputer = computerRepository.save(computer);
        return mapToResponse(savedComputer);
    }

    @Override
    public ComputerResponse updateComputer(Long id, ComputerRequest request) {
        Computer computer = computerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Computer not found"));
                
        ComputerCategory category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
                
        computer.setComputerName(request.getComputerName());
        computer.setBrand(request.getBrand());
        computer.setPrice(request.getPrice());
        computer.setRam(request.getRam());
        computer.setStorage(request.getStorage());
        computer.setComputerCategory(category);
        
        Computer updatedComputer = computerRepository.save(computer);
        return mapToResponse(updatedComputer);
    }

    @Override
    public void deleteComputer(Long id) {
        Computer computer = computerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Computer not found"));
        computerRepository.delete(computer);
    }

    private ComputerResponse mapToResponse(Computer computer) {
        return new ComputerResponse(
                computer.getComputerId(),
                computer.getComputerName(),
                computer.getBrand(),
                computer.getPrice(),
                computer.getRam(),
                computer.getStorage(),
                computer.getComputerCategory() != null ? computer.getComputerCategory().getCategoryName() : null
        );
    }
}
